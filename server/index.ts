import express from 'express';
import OpenAI from 'openai';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';
import crypto from 'crypto';
import TelegramBot from 'node-telegram-bot-api';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

process.on('uncaughtException', (err) => {
  console.error('Uncaught exception (non-fatal):', err.message);
});
process.on('unhandledRejection', (err: any) => {
  console.error('Unhandled rejection (non-fatal):', err?.message || err);
});

const app = express();
app.use(express.json());

const openai = new OpenAI({
  apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY,
  baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL,
});

interface BotSession {
  bot: TelegramBot;
  botUsername: string;
  agentName: string;
  chatId: string;
  chatHistory: Array<{ role: 'user' | 'assistant'; content: string }>;
  createdAt: number;
}

const activeSessions = new Map<string, BotSession>();

const SESSION_TTL = 60 * 60 * 1000;
setInterval(() => {
  const now = Date.now();
  for (const [id, session] of activeSessions.entries()) {
    if (now - session.createdAt > SESSION_TTL) {
      try { session.bot.stopPolling(); } catch {}
      activeSessions.delete(id);
      console.log(`Session ${id} expired and cleaned up`);
    }
  }
}, 5 * 60 * 1000);

function buildSystemPrompt(agentName: string): string {
  return `You are ${agentName}, an AI assistant powered by OpenPrawn. You are helpful, knowledgeable, and respond in a conversational style. Keep responses concise and useful. You were created using the OpenPrawn framework. Your name is ${agentName}.`;
}

async function getAIResponse(
  messages: Array<{ role: string; content: string }>,
  agentName: string
): Promise<string> {
  const systemMessage = {
    role: 'system' as const,
    content: buildSystemPrompt(agentName),
  };

  const completion = await openai.chat.completions.create({
    model: 'gpt-4.1-mini',
    messages: [systemMessage, ...messages] as any,
    max_completion_tokens: 1024,
  });

  return completion.choices[0]?.message?.content || 'Sorry, I could not generate a response.';
}

async function validateBotToken(token: string): Promise<{ valid: boolean; username?: string; error?: string }> {
  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/getMe`);
    const data = await res.json();
    if (data.ok && data.result) {
      return { valid: true, username: data.result.username };
    }
    return { valid: false, error: 'Invalid bot token.' };
  } catch (err: any) {
    return { valid: false, error: err?.message || 'Failed to connect to Telegram.' };
  }
}

app.post('/api/chat', async (req, res) => {
  try {
    const { messages, agentName: reqAgentName } = req.body;

    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: 'messages array is required' });
    }

    const agentName = reqAgentName || 'OpenPrawn';
    const systemMessage = {
      role: 'system' as const,
      content: buildSystemPrompt(agentName),
    };

    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');

    const stream = await openai.chat.completions.create({
      model: 'gpt-4.1-mini',
      messages: [systemMessage, ...messages],
      stream: true,
      max_completion_tokens: 1024,
    });

    for await (const chunk of stream) {
      const content = chunk.choices[0]?.delta?.content || '';
      if (content) {
        res.write(`data: ${JSON.stringify({ content })}\n\n`);
      }
    }

    res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
    res.end();
  } catch (error) {
    console.error('Error in chat endpoint:', error);
    if (res.headersSent) {
      res.write(`data: ${JSON.stringify({ error: 'Failed to generate response' })}\n\n`);
      res.end();
    } else {
      res.status(500).json({ error: 'Failed to generate response' });
    }
  }
});

app.post('/api/telegram/validate', async (req, res) => {
  try {
    const { botToken } = req.body;
    if (!botToken) {
      return res.status(400).json({ valid: false, error: 'botToken is required' });
    }
    const result = await validateBotToken(botToken);
    if (result.valid) {
      res.json({ valid: true, botUsername: result.username });
    } else {
      res.status(400).json({ valid: false, error: result.error || 'Invalid bot token.' });
    }
  } catch (err: any) {
    console.error('Token validation error:', err?.message);
    res.status(400).json({ valid: false, error: 'Failed to validate token.' });
  }
});

app.post('/api/telegram/setup', async (req, res) => {
  try {
    const { botToken, chatId, agentName } = req.body;

    if (!botToken || !chatId || !agentName) {
      return res.status(400).json({ error: 'botToken, chatId, and agentName are required' });
    }

    const sanitizedName = String(agentName).substring(0, 50).replace(/[^\w\s-]/g, '');

    const validation = await validateBotToken(botToken);
    if (!validation.valid) {
      return res.status(400).json({ error: 'Invalid bot token. Please check and try again.' });
    }

    for (const [existingId, session] of activeSessions.entries()) {
      if (session.botUsername === validation.username) {
        try { session.bot.stopPolling(); } catch {}
        activeSessions.delete(existingId);
      }
    }

    const sessionId = crypto.randomBytes(16).toString('hex');

    const bot = new TelegramBot(botToken, { polling: true });
    bot.on('error', (err) => {
      console.error(`Bot error for session ${sessionId}:`, err.message);
    });
    bot.on('polling_error', (err) => {
      console.error(`Polling error for session ${sessionId}:`, err.message);
    });

    const session: BotSession = {
      bot,
      botUsername: validation.username || 'unknown',
      agentName: sanitizedName,
      chatId: String(chatId),
      chatHistory: [],
      createdAt: Date.now(),
    };

    bot.on('message', async (msg) => {
      const msgChatId = String(msg.chat.id);

      if (msgChatId !== session.chatId) {
        try {
          await bot.sendMessage(msg.chat.id, `I'm configured to only respond to a specific chat. Your chat ID is: ${msgChatId}`);
        } catch {}
        return;
      }

      if (!msg.text || msg.text.startsWith('/start')) {
        try {
          await bot.sendMessage(msg.chat.id, `Hi! I'm ${sanitizedName}, powered by OpenPrawn. Send me a message and I'll respond!`);
        } catch {}
        return;
      }

      try {
        await bot.sendChatAction(msg.chat.id, 'typing');

        session.chatHistory.push({ role: 'user', content: msg.text });
        if (session.chatHistory.length > 20) {
          session.chatHistory = session.chatHistory.slice(-20);
        }

        const aiResponse = await getAIResponse(session.chatHistory, sanitizedName);
        session.chatHistory.push({ role: 'assistant', content: aiResponse });

        const maxLen = 4000;
        if (aiResponse.length > maxLen) {
          const chunks = aiResponse.match(new RegExp(`.{1,${maxLen}}`, 'gs')) || [];
          for (const chunk of chunks) {
            await bot.sendMessage(msg.chat.id, chunk);
          }
        } else {
          await bot.sendMessage(msg.chat.id, aiResponse);
        }
      } catch (error: any) {
        console.error('Error handling Telegram message:', error?.message);
        try {
          await bot.sendMessage(msg.chat.id, 'Sorry, something went wrong. Please try again.');
        } catch {}
      }
    });

    activeSessions.set(sessionId, session);
    console.log(`Bot @${validation.username} started for session ${sessionId}`);

    res.json({
      sessionId,
      botUsername: validation.username,
      agentName: sanitizedName,
    });
  } catch (error: any) {
    console.error('Error setting up Telegram bot:', error?.message);
    res.status(500).json({ error: error?.message || 'Failed to set up bot' });
  }
});

app.post('/api/telegram/status', async (req, res) => {
  try {
    const { sessionId } = req.body;
    const session = activeSessions.get(sessionId);

    if (!session) {
      return res.status(404).json({ error: 'Session not found', active: false });
    }

    const uptimeMs = Date.now() - session.createdAt;
    const minutes = Math.floor(uptimeMs / 60000);
    const seconds = Math.floor((uptimeMs % 60000) / 1000);

    res.json({
      active: true,
      botUsername: session.botUsername,
      agentName: session.agentName,
      chatId: session.chatId,
      uptime: `${minutes}m ${seconds}s`,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to get status' });
  }
});

app.post('/api/telegram/stop', async (req, res) => {
  try {
    const { sessionId } = req.body;
    const session = activeSessions.get(sessionId);

    if (session) {
      try { session.bot.stopPolling(); } catch {}
      activeSessions.delete(sessionId);
      console.log(`Bot stopped for session ${sessionId}`);
    }

    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Failed to stop bot' });
  }
});

const distPath = path.resolve(__dirname, '..', 'dist');
const isProduction = fs.existsSync(distPath);

if (isProduction) {
  app.use(express.static(distPath));
  app.get('*', (req, res) => {
    res.sendFile(path.join(distPath, 'index.html'));
  });
}

const PORT = isProduction ? 5000 : 3001;
const HOST = '0.0.0.0';

app.listen(PORT, HOST, () => {
  console.log(`API server running on http://${HOST}:${PORT}`);
});

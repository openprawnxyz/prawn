import { useState, useEffect, useRef, KeyboardEvent } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Terminal } from 'lucide-react';

type LogEntry = {
  type: 'input' | 'output' | 'system' | 'error' | 'ai' | 'success' | 'progress';
  content: string;
  id: string;
};

type ChatMessage = {
  role: 'user' | 'assistant';
  content: string;
};

type TerminalState =
  | 'idle'
  | 'installing'
  | 'installed'
  | 'prompt_token'
  | 'prompt_chatid'
  | 'prompt_agent'
  | 'setting_up'
  | 'ready';

const ASCII_ART = `
 ██████╗ ██████╗ ███████╗███╗   ██╗
██╔═══██╗██╔══██╗██╔════╝████╗  ██║
██║   ██║██████╔╝█████╗  ██╔██╗ ██║
██║   ██║██╔═══╝ ██╔══╝  ██║╚██╗██║
╚██████╔╝██║     ███████╗██║ ╚████║
 ╚═════╝ ╚═╝     ╚══════╝╚═╝  ╚═══╝
██████╗ ██████╗  █████╗ ██╗    ██╗███╗   ██╗
██╔══██╗██╔══██╗██╔══██╗██║    ██║████╗  ██║
██████╔╝██████╔╝███████║██║ █╗ ██║██╔██╗ ██║
██╔═══╝ ██╔══██╗██╔══██║██║███╗██║██║╚██╗██║
██║     ██║  ██║██║  ██║╚███╔███╔╝██║ ╚████║
╚═╝     ╚═╝  ╚═╝╚═╝  ╚═╝ ╚══╝╚══╝ ╚═╝  ╚═══╝`;

const INSTALL_STEPS = [
  { delay: 300, text: 'npm http fetch GET https://registry.npmjs.org/openprawn' },
  { delay: 600, text: 'npm http 200 https://registry.npmjs.org/openprawn' },
  { delay: 400, text: 'npm http fetch GET https://registry.npmjs.org/openprawn/-/openprawn-1.0.4.tgz' },
  { delay: 800, text: 'npm http 200 https://registry.npmjs.org/openprawn/-/openprawn-1.0.4.tgz' },
  { delay: 300, text: '' },
  { delay: 200, text: 'Resolving dependencies...' },
  { delay: 700, text: 'npm http fetch GET https://registry.npmjs.org/@openprawn/core' },
  { delay: 500, text: 'npm http 200 https://registry.npmjs.org/@openprawn/core' },
  { delay: 400, text: 'npm http fetch GET https://registry.npmjs.org/@openprawn/ai-engine' },
  { delay: 600, text: 'npm http 200 https://registry.npmjs.org/@openprawn/ai-engine' },
  { delay: 300, text: 'npm http fetch GET https://registry.npmjs.org/@openprawn/telegram-bridge' },
  { delay: 700, text: 'npm http 200 https://registry.npmjs.org/@openprawn/telegram-bridge' },
  { delay: 400, text: 'npm http fetch GET https://registry.npmjs.org/@openprawn/cli' },
  { delay: 500, text: 'npm http 200 https://registry.npmjs.org/@openprawn/cli' },
  { delay: 300, text: '' },
  { delay: 200, text: 'Downloading packages...' },
  { delay: 1200, text: '[█░░░░░░░░░░░░░░░░░░░] 5% - Fetching @openprawn/core@1.0.4' },
  { delay: 1000, text: '[██░░░░░░░░░░░░░░░░░░] 8% - Fetching @openprawn/core dependencies' },
  { delay: 1100, text: '[███░░░░░░░░░░░░░░░░░] 12% - Fetching @openprawn/ai-engine@2.1.0' },
  { delay: 900, text: '[████░░░░░░░░░░░░░░░░] 16% - Resolving peer dependencies' },
  { delay: 1000, text: '[█████░░░░░░░░░░░░░░░] 20% - Fetching @openprawn/telegram-bridge@1.3.2' },
  { delay: 800, text: '[██████░░░░░░░░░░░░░░] 25% - Extracting packages...' },
  { delay: 1000, text: '[███████░░░░░░░░░░░░░] 30% - Downloading dependencies...' },
  { delay: 1100, text: '[████████░░░░░░░░░░░░] 35% - Installing @openprawn/utils@1.2.0' },
  { delay: 900, text: '[█████████░░░░░░░░░░░] 40% - Installing node-telegram-bot-api@0.66.0' },
  { delay: 1000, text: '[██████████░░░░░░░░░░] 45% - Installing openai@4.78.1' },
  { delay: 800, text: '[███████████░░░░░░░░░] 50% - Installing @openprawn/neural-net@3.0.1' },
  { delay: 1000, text: '[████████████░░░░░░░░] 55% - Installing @openprawn/tokenizer@2.0.3' },
  { delay: 1100, text: '[█████████████░░░░░░░] 60% - Installing @openprawn/stream@1.1.0' },
  { delay: 900, text: '[██████████████░░░░░░] 65% - Compiling native modules...' },
  { delay: 1200, text: '[███████████████░░░░░] 70% - Building @openprawn/ai-engine...' },
  { delay: 1000, text: '[████████████████░░░░] 75% - Building @openprawn/telegram-bridge...' },
  { delay: 900, text: '[█████████████████░░░] 80% - Optimizing bundle...' },
  { delay: 800, text: '[██████████████████░░] 85% - Linking packages...' },
  { delay: 700, text: '[███████████████████░] 92% - Running postinstall scripts...' },
  { delay: 900, text: '[███████████████████░] 95% - Verifying integrity...' },
  { delay: 700, text: '[████████████████████] 100% - Done!' },
  { delay: 300, text: '' },
  { delay: 200, text: 'added 247 packages, and audited 248 packages in 32s' },
  { delay: 200, text: '' },
  { delay: 200, text: '42 packages are looking for funding' },
  { delay: 200, text: '  run `npm fund` for details' },
  { delay: 200, text: '' },
  { delay: 200, text: 'found 0 vulnerabilities' },
];

const INITIAL_LOGS: LogEntry[] = [
  { type: 'system', content: 'OpenPrawn Terminal v1.0.4', id: 'init-1' },
  { type: 'system', content: 'Type "npm install openprawn" to get started, or "help" for commands.', id: 'init-2' },
];

export default function Playground({ onBack }: { onBack: () => void; key?: string }) {
  const [input, setInput] = useState('');
  const [logs, setLogs] = useState<LogEntry[]>(INITIAL_LOGS);
  const [isProcessing, setIsProcessing] = useState(false);
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [terminalState, setTerminalState] = useState<TerminalState>('idle');
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [agentName, setAgentName] = useState('');
  const [botToken, setBotToken] = useState('');
  const [chatId, setChatId] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [logs]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const addLog = (type: LogEntry['type'], content: string) => {
    const entry = { type, content, id: Math.random().toString(36).substr(2, 9) };
    setLogs(prev => [...prev, entry]);
    return entry.id;
  };

  const addLogBatch = (entries: Array<{ type: LogEntry['type']; content: string }>) => {
    setLogs(prev => [
      ...prev,
      ...entries.map(e => ({ ...e, id: Math.random().toString(36).substr(2, 9) })),
    ]);
  };

  const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

  const runInstallSimulation = async () => {
    setIsProcessing(true);
    setTerminalState('installing');

    for (const step of INSTALL_STEPS) {
      await sleep(step.delay);
      if (step.text === '') {
        addLog('output', ' ');
      } else if (step.text.startsWith('[')) {
        addLog('progress', step.text);
      } else if (step.text.startsWith('npm http')) {
        addLog('output', step.text);
      } else {
        addLog('system', step.text);
      }
    }

    await sleep(500);
    addLog('success', ASCII_ART);
    await sleep(800);
    addLogBatch([
      { type: 'system', content: '' },
      { type: 'success', content: 'OpenPrawn installed successfully!' },
      { type: 'system', content: '' },
      { type: 'system', content: 'Let\'s set up your AI agent. Please provide the following:' },
      { type: 'system', content: '' },
      { type: 'system', content: '  Enter your Telegram Bot Token:' },
      { type: 'system', content: '  (Get one from @BotFather on Telegram)' },
    ]);

    setTerminalState('prompt_token');
    setIsProcessing(false);
    setTimeout(() => inputRef.current?.focus(), 50);
  };

  const handleTokenSubmit = async (token: string) => {
    setIsProcessing(true);
    setBotToken(token);
    const masked = token.length > 10
      ? token.substring(0, 6) + '...' + token.substring(token.length - 4)
      : '***';
    addLog('input', `> ${masked}`);
    addLog('system', 'Validating bot token with Telegram servers...');

    try {
      const res = await fetch('/api/telegram/validate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ botToken: token }),
      });
      const data = await res.json();

      if (!res.ok || !data.valid) {
        addLog('error', data.error || 'Invalid bot token.');
        addLog('system', '');
        addLog('system', '  Enter your Telegram Bot Token:');
        addLog('system', '  (Get one from @BotFather on Telegram)');
        setIsProcessing(false);
        setTimeout(() => inputRef.current?.focus(), 50);
        return;
      }

      addLogBatch([
        { type: 'success', content: `Bot token valid! Found @${data.botUsername}` },
        { type: 'system', content: '' },
        { type: 'system', content: '  Enter your Telegram Chat ID:' },
        { type: 'system', content: '  (Send /start to @userinfobot on Telegram to get your ID)' },
      ]);

      setTerminalState('prompt_chatid');
    } catch {
      addLog('error', 'Failed to validate token. Please check your connection and try again.');
      addLog('system', '  Enter your Telegram Bot Token:');
    }

    setIsProcessing(false);
    setTimeout(() => inputRef.current?.focus(), 50);
  };

  const handleChatIdSubmit = async (id: string) => {
    setIsProcessing(true);
    setChatId(id);
    addLog('input', `> ${id}`);
    addLog('system', 'Chat ID saved.');
    await sleep(400);

    addLogBatch([
      { type: 'system', content: '' },
      { type: 'system', content: '  Enter a name for your AI Agent:' },
      { type: 'system', content: '  (This will be how your bot introduces itself)' },
    ]);

    setTerminalState('prompt_agent');
    setIsProcessing(false);
    setTimeout(() => inputRef.current?.focus(), 50);
  };

  const handleAgentNameSubmit = async (name: string) => {
    setIsProcessing(true);
    setAgentName(name);
    addLog('input', `> ${name}`);
    addLog('system', '');
    addLog('system', 'Setting up your AI agent...');
    setTerminalState('setting_up');

    try {
      const response = await fetch('/api/telegram/setup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ botToken, chatId, agentName: name }),
      });

      const data = await response.json();

      if (!response.ok) {
        addLog('error', `Setup failed: ${data.error || 'Unknown error'}`);
        addLog('system', '');
        addLog('system', 'Please check your credentials and try again.');
        addLog('system', '  Enter your Telegram Bot Token:');
        setTerminalState('prompt_token');
        setIsProcessing(false);
        return;
      }

      setSessionId(data.sessionId);
      await sleep(500);

      addLogBatch([
        { type: 'system', content: 'Connecting to Telegram servers...' },
      ]);
      await sleep(800);
      addLogBatch([
        { type: 'success', content: `Bot @${data.botUsername} is now online!` },
      ]);
      await sleep(400);

      addLogBatch([
        { type: 'system', content: '' },
        { type: 'success', content: '═══════════════════════════════════════════' },
        { type: 'success', content: `  Agent "${name}" is ready!` },
        { type: 'success', content: '═══════════════════════════════════════════' },
        { type: 'system', content: '' },
        { type: 'system', content: '  You can now:' },
        { type: 'system', content: '  • Chat here in the terminal (AI will respond)' },
        { type: 'system', content: `  • Chat with @${data.botUsername} on Telegram` },
        { type: 'system', content: '  • Type "status" to check bot status' },
        { type: 'system', content: '  • Type "stop" to stop the bot' },
        { type: 'system', content: '  • Type "clear" to clear terminal' },
        { type: 'system', content: '' },
      ]);

      setTerminalState('ready');
    } catch (error) {
      addLog('error', 'Failed to connect to server. Please try again.');
      addLog('system', '  Enter your Telegram Bot Token:');
      setTerminalState('prompt_token');
    }

    setIsProcessing(false);
    setTimeout(() => inputRef.current?.focus(), 50);
  };

  const chatWithAI = async (userMessage: string) => {
    const newHistory: ChatMessage[] = [...chatHistory, { role: 'user', content: userMessage }];
    setChatHistory(newHistory);

    const responseId = Math.random().toString(36).substr(2, 9);
    setLogs(prev => [...prev, { type: 'ai', content: '', id: responseId }]);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: newHistory,
          sessionId,
          agentName: agentName || undefined,
        }),
      });

      if (!response.ok) throw new Error('API request failed');

      const reader = response.body?.getReader();
      if (!reader) throw new Error('No response body');

      const decoder = new TextDecoder();
      let buffer = '';
      let fullResponse = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() || '';

        for (const line of lines) {
          if (!line.startsWith('data: ')) continue;
          try {
            const data = JSON.parse(line.slice(6));
            if (data.content) {
              fullResponse += data.content;
              setLogs(prev => {
                const updated = [...prev];
                const idx = updated.findIndex(l => l.id === responseId);
                if (idx !== -1) {
                  updated[idx] = { ...updated[idx], content: fullResponse };
                }
                return updated;
              });
            }
          } catch {}
        }
      }

      setChatHistory(prev => [...prev, { role: 'assistant', content: fullResponse }]);
    } catch {
      setLogs(prev => {
        const updated = [...prev];
        const idx = updated.findIndex(l => l.id === responseId);
        if (idx !== -1) {
          updated[idx] = { ...updated[idx], type: 'error', content: 'Failed to get AI response. Please try again.' };
        }
        return updated;
      });
    }
  };

  const processCommand = async (cmd: string) => {
    const trimmed = cmd.trim();
    if (trimmed === '') return;

    const command = trimmed.toLowerCase();

    if (terminalState === 'prompt_token') {
      await handleTokenSubmit(trimmed);
      setInput('');
      return;
    }
    if (terminalState === 'prompt_chatid') {
      await handleChatIdSubmit(trimmed);
      setInput('');
      return;
    }
    if (terminalState === 'prompt_agent') {
      await handleAgentNameSubmit(trimmed);
      setInput('');
      return;
    }

    setIsProcessing(true);
    addLog('input', `> ${cmd}`);

    switch (true) {
      case command === 'help':
        if (terminalState === 'ready') {
          addLog('output', `Available commands:
  status    - Check bot status
  stop      - Stop the Telegram bot
  clear     - Clear terminal
  exit      - Return to website

Or just type anything to chat with your AI agent!`);
        } else {
          addLog('output', `Available commands:
  npm install openprawn  - Install OpenPrawn
  clear                  - Clear terminal
  exit                   - Return to website
  help                   - Show this message`);
        }
        break;

      case command === 'clear':
        setLogs([]);
        setChatHistory([]);
        break;

      case command === 'exit':
        if (sessionId) {
          try {
            await fetch('/api/telegram/stop', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ sessionId }),
            });
          } catch {}
        }
        onBack();
        break;

      case command === 'npm install openprawn':
        if (terminalState !== 'idle') {
          addLog('system', 'OpenPrawn is already installed.');
          break;
        }
        setInput('');
        setIsProcessing(false);
        await runInstallSimulation();
        return;

      case command === 'status':
        if (terminalState === 'ready' && sessionId) {
          try {
            const res = await fetch('/api/telegram/status', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ sessionId }),
            });
            const data = await res.json();
            addLog('output', `Bot Status:
  Bot:       @${data.botUsername || 'unknown'}
  Agent:     ${data.agentName || 'unknown'}
  Chat ID:   ${data.chatId || 'unknown'}
  Status:    ${data.active ? 'Online' : 'Offline'}
  Uptime:    ${data.uptime || 'N/A'}`);
          } catch {
            addLog('error', 'Failed to fetch status.');
          }
        } else {
          addLog('system', 'No active bot. Run "npm install openprawn" first.');
        }
        break;

      case command === 'stop':
        if (sessionId) {
          try {
            await fetch('/api/telegram/stop', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ sessionId }),
            });
            addLog('success', 'Telegram bot stopped.');
            setSessionId(null);
            setTerminalState('installed');
          } catch {
            addLog('error', 'Failed to stop bot.');
          }
        } else {
          addLog('system', 'No active bot running.');
        }
        break;

      default:
        if (terminalState === 'ready') {
          await chatWithAI(trimmed);
        } else {
          addLog('system', 'Run "npm install openprawn" first to get started.');
        }
    }

    setIsProcessing(false);
    setInput('');
    setTimeout(() => inputRef.current?.focus(), 10);
  };

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Enter' && !isProcessing) {
      processCommand(input);
    }
  };

  const getPlaceholder = () => {
    if (isProcessing) return 'Processing...';
    switch (terminalState) {
      case 'prompt_token': return 'Paste your bot token here...';
      case 'prompt_chatid': return 'Enter your chat ID...';
      case 'prompt_agent': return 'Enter agent name...';
      case 'ready': return 'Chat with your AI agent or type a command...';
      default: return 'Type a command...';
    }
  };

  const getPromptSymbol = () => {
    switch (terminalState) {
      case 'prompt_token':
      case 'prompt_chatid':
      case 'prompt_agent':
        return '>';
      default:
        return '$';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="min-h-screen bg-[#0d0d0d] p-4 md:p-8 flex flex-col font-mono text-sm md:text-base"
    >
      <div className="max-w-5xl mx-auto w-full flex-1 flex flex-col border-4 border-[#333] shadow-[0_0_50px_rgba(0,0,0,0.5)] bg-black rounded-lg overflow-hidden">
        <div className="bg-[#333] p-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <div className="w-3 h-3 rounded-full bg-yellow-500" />
            <div className="w-3 h-3 rounded-full bg-green-500" />
          </div>
          <div className="text-gray-400 font-bold flex items-center gap-2">
            <Terminal className="w-4 h-4" />
            openprawn@terminal:~
          </div>
          <button onClick={onBack} className="text-gray-400 hover:text-white">
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>

        <div
          className="flex-1 p-6 overflow-y-auto text-green-500 font-bold"
          onClick={() => inputRef.current?.focus()}
        >
          {logs.map((log) => (
            <div key={log.id} className="mb-1 break-words">
              {log.type === 'input' && <span className="text-white">{log.content}</span>}
              {log.type === 'error' && <span className="text-red-500">{log.content}</span>}
              {log.type === 'system' && <span className="text-blue-400">{log.content || '\u00A0'}</span>}
              {log.type === 'output' && <span className="text-gray-400 whitespace-pre-wrap">{log.content}</span>}
              {log.type === 'progress' && <span className="text-yellow-400 whitespace-pre-wrap">{log.content}</span>}
              {log.type === 'success' && <span className="text-green-400 whitespace-pre-wrap">{log.content}</span>}
              {log.type === 'ai' && (
                <span className="text-green-300 whitespace-pre-wrap">
                  {log.content || <span className="animate-pulse">▌</span>}
                </span>
              )}
            </div>
          ))}

          {!isProcessing && (
            <div className="flex items-center gap-2 mt-2">
              <span className="text-[#ff4400]">{getPromptSymbol()}</span>
              <input
                ref={inputRef}
                type={terminalState === 'prompt_token' ? 'password' : 'text'}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                disabled={isProcessing}
                autoComplete="off"
                spellCheck={false}
                className="flex-1 bg-transparent border-none outline-none text-white placeholder-gray-700"
                placeholder={getPlaceholder()}
              />
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>
    </motion.div>
  );
}

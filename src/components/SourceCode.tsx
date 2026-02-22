import { motion } from 'motion/react';
import { ArrowLeft, GitBranch, Folder, FileCode, Copy, Check } from 'lucide-react';
import { useState } from 'react';

const FILE_TREE = [
  { name: 'src', type: 'folder', children: [
    { name: 'core', type: 'folder', children: [
      { name: 'brain.ts', type: 'file' },
      { name: 'scheduler.ts', type: 'file' },
      { name: 'memory.ts', type: 'file' }
    ]},
    { name: 'skills', type: 'folder', children: [
      { name: 'whatsapp.ts', type: 'file' },
      { name: 'discord.ts', type: 'file' },
      { name: 'email.ts', type: 'file' }
    ]},
    { name: 'config.ts', type: 'file' },
    { name: 'index.ts', type: 'file' }
  ]},
  { name: 'package.json', type: 'file' },
  { name: 'README.md', type: 'file' },
  { name: '.env.example', type: 'file' }
];

const CODE_SAMPLES = {
  'brain.ts': `import { LLM } from './llm';
import { Memory } from './memory';

export class PrawnBrain {
  private llm: LLM;
  private memory: Memory;

  constructor() {
    this.llm = new LLM({ model: 'prawn-7b-quantized' });
    this.memory = new Memory({ storage: 'sqlite' });
  }

  async process(input: string, context: any) {
    const history = await this.memory.retrieve(context.userId);
    const prompt = this.buildPrompt(input, history);
    
    const response = await this.llm.generate(prompt);
    
    if (response.hasAction) {
      return this.executeAction(response.action);
    }
    
    return response.text;
  }
}`,
  'scheduler.ts': `import { CronJob } from 'cron';

export class Scheduler {
  private jobs: Map<string, CronJob> = new Map();

  schedule(cronTime: string, task: () => void) {
    const job = new CronJob(cronTime, task);
    job.start();
    return job;
  }

  // The heartbeat of the prawn
  startHeartbeat() {
    this.schedule('*/5 * * * *', () => {
      console.log('🦐 Prawn pulse check...');
      this.checkPendingTasks();
    });
  }
}`,
  'whatsapp.ts': `import { Client } from 'whatsapp-web.js';

export const whatsappSkill = {
  name: 'whatsapp',
  init: async (brain) => {
    const client = new Client();
    
    client.on('message', async (msg) => {
      if (msg.body.startsWith('!prawn')) {
        const reply = await brain.process(msg.body);
        msg.reply(reply);
      }
    });

    await client.initialize();
    console.log('WhatsApp client ready');
  }
}`
};

export default function SourceCode({ onBack }: { onBack: () => void; key?: string }) {
  const [activeFile, setActiveFile] = useState('brain.ts');
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(CODE_SAMPLES[activeFile as keyof typeof CODE_SAMPLES] || '');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 100 }}
      className="min-h-screen bg-[#1e1e1e] text-gray-300 p-4 md:p-8 font-mono"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8 border-b border-gray-700 pb-4">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 font-bold hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> BACK TO SURFACE
          </button>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <GitBranch className="w-4 h-4" />
            <span>main</span>
            <span className="mx-2">/</span>
            <span>v1.0.4-stable</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-0 border border-gray-700 rounded-lg overflow-hidden bg-[#252526]">
          {/* File Explorer */}
          <div className="col-span-1 border-r border-gray-700 bg-[#252526] p-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-4">Explorer</h3>
            <div className="flex flex-col gap-1 text-sm">
              {FILE_TREE.map((item, i) => (
                <FileTreeItem key={i} item={item} activeFile={activeFile} onSelect={setActiveFile} />
              ))}
            </div>
          </div>

          {/* Code Editor */}
          <div className="col-span-3 bg-[#1e1e1e] min-h-[600px] flex flex-col">
            {/* Tabs */}
            <div className="flex bg-[#252526] overflow-x-auto">
              {Object.keys(CODE_SAMPLES).map(file => (
                <button
                  key={file}
                  onClick={() => setActiveFile(file)}
                  className={`px-4 py-2 text-sm border-r border-gray-700 flex items-center gap-2 ${activeFile === file ? 'bg-[#1e1e1e] text-white border-t-2 border-t-prawn' : 'text-gray-500 hover:bg-[#2a2a2b]'}`}
                >
                  <FileCode className="w-3 h-3" />
                  {file}
                </button>
              ))}
            </div>

            {/* Code Content */}
            <div className="p-6 relative flex-1 overflow-auto">
              <button 
                onClick={handleCopy}
                className="absolute top-4 right-4 p-2 rounded hover:bg-gray-700 transition-colors text-gray-500 hover:text-white"
              >
                {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
              </button>
              
              <pre className="font-mono text-sm leading-relaxed">
                <code className="language-typescript">
                  {CODE_SAMPLES[activeFile as keyof typeof CODE_SAMPLES] || '// Select a file to view source'}
                </code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function FileTreeItem({ item, depth = 0, activeFile, onSelect }: any) {
  const isFolder = item.type === 'folder';
  const isActive = item.name === activeFile;

  return (
    <div>
      <div 
        className={`flex items-center gap-2 py-1 px-2 cursor-pointer hover:bg-[#2a2a2b] hover:text-white transition-colors ${isActive ? 'bg-[#37373d] text-white' : ''}`}
        style={{ paddingLeft: `${depth * 12 + 8}px` }}
        onClick={() => !isFolder && onSelect(item.name)}
      >
        {isFolder ? <Folder className="w-3 h-3 text-blue-400" /> : <FileCode className="w-3 h-3 text-yellow-400" />}
        <span>{item.name}</span>
      </div>
      {isFolder && item.children && (
        <div>
          {item.children.map((child: any, i: number) => (
            <FileTreeItem key={i} item={child} depth={depth + 1} activeFile={activeFile} onSelect={onSelect} />
          ))}
        </div>
      )}
    </div>
  );
}

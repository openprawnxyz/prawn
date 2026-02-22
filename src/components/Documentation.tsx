import { motion } from 'motion/react';
import { ArrowLeft, Terminal, Code, Cpu, MessageSquare } from 'lucide-react';

export default function Documentation({ onBack }: { onBack: () => void; key?: string }) {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 100 }}
      className="min-h-screen bg-white p-4 md:p-8"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Sidebar */}
        <div className="md:col-span-1 border-r-4 border-black pr-8 hidden md:block sticky top-8 h-fit">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 font-mono font-bold hover:text-prawn mb-8"
          >
            <ArrowLeft className="w-4 h-4" /> BACK
          </button>
          
          <nav className="flex flex-col gap-4 font-mono text-sm">
            <a href="#install" className="hover:text-prawn hover:underline">1. Installation</a>
            <a href="#config" className="hover:text-prawn hover:underline">2. Configuration</a>
            <a href="#skills" className="hover:text-prawn hover:underline">3. Creating Skills</a>
            <a href="#deploy" className="hover:text-prawn hover:underline">4. Deployment</a>
          </nav>
        </div>

        {/* Mobile Back Button */}
        <div className="md:hidden mb-8">
           <button 
            onClick={onBack}
            className="flex items-center gap-2 font-mono font-bold hover:text-prawn"
          >
            <ArrowLeft className="w-4 h-4" /> BACK
          </button>
        </div>

        {/* Content */}
        <div className="md:col-span-3 font-mono">
          <h1 className="text-6xl font-display mb-8">DOCS</h1>

          <section id="install" className="mb-16">
            <h2 className="text-3xl font-bold mb-4 flex items-center gap-2">
              <Terminal className="w-6 h-6 text-prawn" /> 1. Installation
            </h2>
            <p className="mb-4">
              OpenPrawn runs on Node.js v18+. Install it globally or run it via npx.
            </p>
            <div className="bg-black text-white p-4 rounded-none border-4 border-gray-800 shadow-[8px_8px_0px_#888]">
              <code>npm install -g openprawn</code>
            </div>
          </section>

          <section id="config" className="mb-16">
            <h2 className="text-3xl font-bold mb-4 flex items-center gap-2">
              <Cpu className="w-6 h-6 text-prawn" /> 2. Configuration
            </h2>
            <p className="mb-4">
              Create a <code>prawn.config.json</code> in your project root. This defines your bot's personality and connected platforms.
            </p>
            <div className="bg-gray-100 p-6 border-l-4 border-prawn">
              <pre className="text-sm overflow-x-auto">
{`{
  "name": "MyPrawn",
  "platforms": ["whatsapp", "discord"],
  "personality": "chaotic-neutral",
  "skills": ["weather", "crypto", "reminders"]
}`}
              </pre>
            </div>
          </section>

          <section id="skills" className="mb-16">
            <h2 className="text-3xl font-bold mb-4 flex items-center gap-2">
              <Code className="w-6 h-6 text-prawn" /> 3. Creating Skills
            </h2>
            <p className="mb-4">
              Skills are just JavaScript functions exported from a file. They can hook into messages, schedules, or events.
            </p>
            <div className="bg-black text-white p-6 border-4 border-gray-800 shadow-[8px_8px_0px_#888]">
              <pre className="text-sm overflow-x-auto">
{`export default {
  name: 'ping',
  description: 'Replies with Pong!',
  execute: async ({ message, reply }) => {
    if (message.content === '!ping') {
      await reply('Pong! 🦐');
    }
  }
}`}
              </pre>
            </div>
          </section>

          <section id="deploy" className="mb-16">
            <h2 className="text-3xl font-bold mb-4 flex items-center gap-2">
              <MessageSquare className="w-6 h-6 text-prawn" /> 4. Deployment
            </h2>
            <p className="mb-4">
              Run it on your laptop, a Raspberry Pi, or a VPS. Just keep the process alive.
            </p>
            <div className="bg-black text-white p-4 rounded-none border-4 border-gray-800 shadow-[8px_8px_0px_#888]">
              <code>openprawn start --daemon</code>
            </div>
          </section>

        </div>
      </div>
    </motion.div>
  );
}

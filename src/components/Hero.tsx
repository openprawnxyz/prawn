import { motion } from 'motion/react';
import { ArrowRight, Terminal, Zap, Shield, Globe, Cpu, Check, Copy } from 'lucide-react';
import { useState } from 'react';

export default function Hero({ onReadManifesto, onTryDemo }: { onReadManifesto?: () => void; onTryDemo?: () => void }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText('npm install openprawn');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden border-b-4 border-black bg-prawn">
      {/* Background Noise/Texture could go here */}
      
      <div className="container mx-auto px-4 z-10 relative">
        <motion.div 
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "circOut" }}
          className="text-center"
        >
          <h1 className="text-[15vw] leading-[0.8] text-black mix-blend-multiply mb-4">
            OPEN<br/>PRAWN
          </h1>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="max-w-3xl mx-auto bg-black text-white p-6 md:p-8 brutalist-border border-white shadow-[8px_8px_0px_rgba(255,255,255,1)] rotate-[-1deg]"
        >
          <p className="text-lg md:text-xl font-mono leading-relaxed">
            The open-source rebel prawn flipping the script on passive AI. 
            No gatekeepers. No subscriptions. Just pure, unfiltered prawn power.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-12 flex flex-col md:flex-row gap-6 justify-center items-center"
        >
          <button 
            onClick={handleCopy}
            className="group bg-white text-black text-xl px-8 py-4 font-bold uppercase tracking-wider border-4 border-black shadow-[6px_6px_0px_#000] hover:translate-y-[-2px] hover:shadow-[8px_8px_0px_#000] active:translate-y-[2px] active:shadow-[2px_2px_0px_#000] transition-all flex items-center gap-2 cursor-pointer min-w-[300px] justify-center"
          >
            {copied ? (
              <>
                <Check className="w-6 h-6 text-green-600" />
                <span>COPIED!</span>
              </>
            ) : (
              <>
                <Terminal className="w-6 h-6" />
                <span>npm install openprawn</span>
              </>
            )}
          </button>
          
          <button 
            onClick={onReadManifesto}
            className="text-black font-mono font-bold text-lg underline decoration-4 underline-offset-4 hover:bg-black hover:text-white px-2 transition-colors cursor-pointer"
          >
            Read the Manifesto
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-8 text-center"
        >
          <button 
            onClick={onTryDemo}
            className="text-sm font-mono uppercase tracking-widest border-b border-black hover:text-white hover:bg-black transition-colors pb-1"
          >
            Try terminal &rarr;
          </button>
        </motion.div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-10 left-10 w-24 h-24 rounded-full flex items-center justify-center hidden md:flex">
        <img src="/logo.png" alt="OpenPrawn" className="w-24 h-24 object-contain" />
      </div>
    </section>
  );
}

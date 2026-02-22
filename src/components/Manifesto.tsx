import { motion } from 'motion/react';
import { ArrowLeft, Terminal } from 'lucide-react';

export default function Manifesto({ onBack }: { onBack: () => void; key?: string }) {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 100 }}
      className="min-h-screen bg-prawn p-4 md:p-8"
    >
      <div className="max-w-4xl mx-auto bg-white border-4 border-black shadow-[12px_12px_0px_#000] p-8 md:p-16 relative">
        <button 
          onClick={onBack}
          className="absolute top-4 left-4 md:top-8 md:left-8 flex items-center gap-2 font-mono font-bold hover:underline"
        >
          <ArrowLeft className="w-4 h-4" /> BACK
        </button>

        <div className="mt-12">
          <h1 className="text-6xl md:text-8xl font-display mb-8 leading-[0.8]">
            THE PRAWN<br/>MANIFESTO
          </h1>
          
          <div className="prose prose-lg font-mono max-w-none">
            <p className="text-xl font-bold mb-8 border-l-4 border-black pl-4">
              We are the bottom feeders of the digital ocean. While the whales fight for dominance, we clean up the mess.
            </p>

            <h3 className="text-2xl font-bold uppercase mt-12 mb-4 flex items-center gap-2">
              <Terminal className="w-6 h-6" /> 1. Automation is a Right
            </h3>
            <p>
              Automation shouldn't be locked behind a $20/month subscription. It belongs to the people. 
              If a computer can do it, a human shouldn't have to. OpenPrawn exists to liberate your time, not rent it back to you.
            </p>

            <h3 className="text-2xl font-bold uppercase mt-12 mb-4 flex items-center gap-2">
              <Terminal className="w-6 h-6" /> 2. Local First, Cloud Never
            </h3>
            <p>
              Your data is your own. It shouldn't leave your machine unless you tell it to. 
              We build for the edge, for the Raspberry Pi in your closet, for the laptop on your desk. 
              The cloud is just someone else's computer. Trust no one.
            </p>

            <h3 className="text-2xl font-bold uppercase mt-12 mb-4 flex items-center gap-2">
              <Terminal className="w-6 h-6" /> 3. Chaos is a Feature
            </h3>
            <p>
              Polished products are boring. We embrace the jank, the hacks, the midnight commits. 
              OpenPrawn is a living, breathing organism. It molts, it grows, it breaks, it evolves. 
              Join the chaos.
            </p>

            <div className="mt-16 pt-8 border-t-4 border-black flex flex-col md:flex-row justify-between items-center gap-8">
              <div className="text-sm text-gray-500 uppercase tracking-widest">
                Signed by the Collective
              </div>
              <div className="text-4xl font-display rotate-[-2deg]">
                PINCH THE FUTURE
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

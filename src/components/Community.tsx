import { motion } from 'motion/react';

export default function Community() {
  return (
    <section className="bg-prawn py-24 border-b-4 border-black relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:16px_16px]"></div>
      
      <div className="container mx-auto px-4 relative z-10 text-center">
        <h2 className="text-6xl md:text-8xl font-display text-black mb-8 uppercase">
          Join the School
        </h2>
        
        <div className="max-w-4xl mx-auto bg-black text-white p-8 md:p-12 border-4 border-white shadow-[12px_12px_0px_#fff] rotate-1">
          <p className="font-mono text-lg md:text-xl mb-8">
            Star the repo, fork it, break it, fix it, ship your craziest prawn skill. 
            This isn't another chatbot, it's your personal digital crustacean army.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button className="bg-prawn text-black border-2 border-white px-6 py-4 font-bold text-xl uppercase hover:bg-white transition-colors">
              GitHub Repo
            </button>
            <button className="bg-transparent text-white border-2 border-white px-6 py-4 font-bold text-xl uppercase hover:bg-white hover:text-black transition-colors">
              Discord Server
            </button>
            <a href="https://x.com/openprawnxyz" target="_blank" rel="noopener noreferrer" className="bg-transparent text-white border-2 border-white px-6 py-4 font-bold text-xl uppercase hover:bg-white hover:text-black transition-colors">
              Follow on X
            </a>
          </div>
        </div>

        <div className="mt-24 flex justify-center gap-4 flex-wrap">
          {['scrappy', 'local', 'open', 'chaotic', 'free'].map((tag, i) => (
            <span key={i} className="bg-white text-black px-4 py-2 font-mono font-bold text-sm border-2 border-black shadow-[4px_4px_0px_#000] rotate-[-2deg] hover:rotate-[2deg] transition-transform cursor-default">
              #{tag}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

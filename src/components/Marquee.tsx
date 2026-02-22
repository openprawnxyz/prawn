import { motion } from 'motion/react';

const MESSAGES = [
  "WHATSAPP", "TELEGRAM", "DISCORD", "SIGNAL", "SLACK", "IRC", "MATRIX", "EMAIL", "TWITTER"
];

export default function Marquee() {
  return (
    <div className="bg-black text-white py-6 border-b-4 border-white overflow-hidden flex relative z-20">
      <div className="animate-marquee-reverse whitespace-nowrap flex gap-12 items-center">
        {[...MESSAGES, ...MESSAGES, ...MESSAGES].map((msg, i) => (
          <div key={i} className="flex items-center gap-12">
            <span className="text-4xl md:text-6xl font-display tracking-wider text-transparent stroke-text hover:text-prawn transition-colors cursor-default select-none" style={{ WebkitTextStroke: '2px white' }}>
              {msg}
            </span>
            <span className="w-4 h-4 bg-prawn rotate-45"></span>
          </div>
        ))}
      </div>
    </div>
  );
}

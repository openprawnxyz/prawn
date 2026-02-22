import { motion } from 'motion/react';
import { Cpu, Lock, Zap, Network, Layers, Coffee } from 'lucide-react';

const features = [
  {
    icon: <Cpu className="w-8 h-8" />,
    title: "Local-First Core",
    desc: "Runs on your metal. Raspberry Pi, old laptop, or gaming rig. No cloud middleman sniffing your packets."
  },
  {
    icon: <Network className="w-8 h-8" />,
    title: "Omnipresent",
    desc: "Lives in your chat apps. WhatsApp, Telegram, Discord. It's where you are, 24/7."
  },
  {
    icon: <Zap className="w-8 h-8" />,
    title: "Ferocious Automation",
    desc: "Heartbeat schedulers, file system access, browser control. It does the boring stuff so you don't have to."
  },
  {
    icon: <Layers className="w-8 h-8" />,
    title: "Skill Plugins",
    desc: "Teach it new tricks in plain markdown. The community is molting out new skills daily."
  },
  {
    icon: <Lock className="w-8 h-8" />,
    title: "Zero Gatekeepers",
    desc: "No subscriptions, no API limits (bring your own keys), no corporate overlords."
  },
  {
    icon: <Coffee className="w-8 h-8" />,
    title: "Mild Chaos",
    desc: "Born from a weekend hack. It's scrappy, it's fast, and it might just take over the world."
  }
];

export default function Features() {
  return (
    <section className="bg-white py-24 border-b-4 border-black">
      <div className="container mx-auto px-4">
        <div className="mb-16">
          <h2 className="text-7xl md:text-9xl font-display text-black mb-4">
            UNDER THE<br/><span className="text-prawn">HOOD</span>
          </h2>
          <p className="text-xl font-mono max-w-2xl border-l-4 border-black pl-6 py-2">
            Simple yet ferocious. OpenPrawn doesn't judge, it just executes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="bg-gray-100 p-8 border-4 border-black shadow-[8px_8px_0px_#000] hover:bg-prawn hover:text-white transition-colors group"
            >
              <div className="mb-6 border-2 border-black w-16 h-16 flex items-center justify-center bg-white text-black group-hover:shadow-[4px_4px_0px_#000]">
                {f.icon}
              </div>
              <h3 className="text-3xl font-display mb-4">{f.title}</h3>
              <p className="font-mono text-sm leading-relaxed opacity-80 group-hover:opacity-100">
                {f.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

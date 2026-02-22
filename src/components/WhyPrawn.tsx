import { motion, useScroll, useTransform } from 'motion/react';
import { ShieldCheck, Server, Zap, Users, Wrench } from 'lucide-react';
import { useRef } from 'react';

const benefits = [
  {
    icon: <ShieldCheck className="w-10 h-10" />,
    title: "No Gatekeepers",
    subtitle: "vs. Corporate Overlords",
    desc: "Traditional AI is locked behind APIs, subscriptions, and 'safety' filters that treat you like a child. OpenPrawn is yours. No limits, no censorship, no monthly tribute."
  },
  {
    icon: <Server className="w-10 h-10" />,
    title: "Local-First",
    subtitle: "vs. Cloud Dependency",
    desc: "They want your data in their cloud. We want your data on your drive. OpenPrawn runs on your hardware, keeps your secrets secret, and works when the internet dies."
  },
  {
    icon: <Zap className="w-10 h-10" />,
    title: "Pure Prawn Power",
    subtitle: "vs. Passive Chatbots",
    desc: "Chatbots wait for you to type. OpenPrawn acts. It raids your inbox, scripts your workflows, and automates the boring stuff while you sleep. It's not a chat, it's a workforce."
  },
  {
    icon: <Users className="w-10 h-10" />,
    title: "Community Driven",
    subtitle: "vs. Closed Source",
    desc: "Built by the people, for the people. Thousands of developers contributing skills, plugins, and chaos. No corporate roadmap, just pure community velocity."
  },
  {
    icon: <Wrench className="w-10 h-10" />,
    title: "Fully Customizable",
    subtitle: "vs. One Size Fits All",
    desc: "Don't like how it thinks? Change it. Want it to speak in pirate? Done. OpenPrawn is a canvas for your automation dreams, not a rigid product."
  }
];

export default function WhyPrawn() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.3, 1, 0.3]);

  return (
    <section ref={ref} className="relative py-24 border-b-4 border-black overflow-hidden bg-white">
      {/* Parallax Background */}
      <motion.div 
        style={{ y: backgroundY, opacity }}
        className="absolute inset-0 pointer-events-none z-0"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,69,0,0.15),transparent_70%)]" />
        <div className="absolute top-0 left-0 w-full h-full opacity-20 bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:24px_24px]" />
      </motion.div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="mb-16 text-right">
          <h2 className="text-7xl md:text-9xl font-display text-black mb-4 leading-[0.8]">
            WHY<br/><span className="text-prawn">PRAWN?</span>
          </h2>
          <p className="text-xl font-mono max-w-2xl ml-auto border-r-4 border-black pr-6 py-2">
            Because the future belongs to the bold, not the rented.
          </p>
        </div>

        <div className="flex flex-col gap-8">
          {benefits.map((b, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`flex flex-col md:flex-row items-stretch border-4 border-black shadow-[8px_8px_0px_#000] hover:shadow-[12px_12px_0px_#000] transition-shadow bg-white ${i % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}
            >
              <div className="bg-black text-white p-8 md:w-1/3 flex flex-col justify-center items-center text-center border-b-4 md:border-b-0 md:border-r-4 border-black">
                <div className="mb-4 text-prawn">
                  {b.icon}
                </div>
                <h3 className="text-4xl font-display uppercase leading-none mb-2">{b.title}</h3>
                <span className="font-mono text-sm text-gray-400 uppercase tracking-widest">{b.subtitle}</span>
              </div>
              
              <div className="p-8 md:w-2/3 flex items-center bg-gray-50 hover:bg-prawn hover:text-white transition-colors group">
                <p className="font-mono text-lg md:text-xl leading-relaxed">
                  {b.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

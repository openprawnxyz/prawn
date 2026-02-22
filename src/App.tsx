import { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import Features from './components/Features';
import Community from './components/Community';
import WhyPrawn from './components/WhyPrawn';
import Footer from './components/Footer';
import Manifesto from './components/Manifesto';
import Documentation from './components/Documentation';
import SourceCode from './components/SourceCode';
import Playground from './components/Playground';

export default function App() {
  const [page, setPage] = useState<'home' | 'manifesto' | 'docs' | 'source' | 'playground'>('home');

  return (
    <main className="min-h-screen bg-prawn selection:bg-black selection:text-prawn overflow-x-hidden">
      <AnimatePresence mode="wait">
        {page === 'home' ? (
          <div key="home">
            <Hero 
              onReadManifesto={() => setPage('manifesto')} 
              onTryDemo={() => setPage('playground')}
            />
            <Marquee />
            <Features />
            <Community />
            <WhyPrawn />
            <Footer 
              onOpenDocs={() => setPage('docs')} 
              onOpenManifesto={() => setPage('manifesto')}
              onOpenSource={() => setPage('source')}
            />
          </div>
        ) : page === 'manifesto' ? (
          <Manifesto key="manifesto" onBack={() => setPage('home')} />
        ) : page === 'docs' ? (
          <Documentation key="docs" onBack={() => setPage('home')} />
        ) : page === 'source' ? (
          <SourceCode key="source" onBack={() => setPage('home')} />
        ) : (
          <Playground key="playground" onBack={() => setPage('home')} />
        )}
      </AnimatePresence>
    </main>
  );
}

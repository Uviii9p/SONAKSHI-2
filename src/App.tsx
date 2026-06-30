import React, { useRef } from 'react';
import { HeroSection } from './components/HeroSection';
import { LetterSection } from './components/LetterSection';
import { MemoriesSection } from './components/MemoriesSection';
import { WhySpecialSection } from './components/WhySpecialSection';
import { GiftBoxSection } from './components/GiftBoxSection';
import { ApologySection } from './components/ApologySection';
import { FloatingHearts } from './components/FloatingHearts';

function App() {
  const contentRef = useRef<HTMLDivElement>(null);

  const handleOpenHeart = () => {
    contentRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-pink-50 via-rose-50 to-purple-50 overflow-hidden font-sans">
      {/* Background Effect */}
      <div className="fixed inset-0 pointer-events-none opacity-40">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-pink-200 blur-[100px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[60%] rounded-full bg-purple-200 blur-[120px]" />
      </div>

      <FloatingHearts />

      <main className="relative z-10 container mx-auto">
        <HeroSection onOpenHeart={handleOpenHeart} />
        
        <div ref={contentRef}>
          <LetterSection />
          <MemoriesSection />
          <WhySpecialSection />
          <GiftBoxSection />
          <ApologySection />
        </div>
      </main>
    </div>
  );
}

export default App;

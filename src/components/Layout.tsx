import React from 'react';
import type { ReactNode } from 'react';
import { Ghost } from 'lucide-react';
import { GradientDots } from './ui/gradient-dots';

interface LayoutProps {
  children: ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* Animated gradient dots background */}
      <GradientDots
        duration={25}
        colorCycleDuration={6}
        backgroundColor="#000000"
        dotSize={4}
        spacing={20}
        className="fixed opacity-100"
      />

      <header className="relative backdrop-blur-xl bg-black/70 border-b-2 border-white/20 z-20">
        <div className="container mx-auto px-8 py-6 flex items-center gap-4">
          <Ghost className="text-ghost-green drop-shadow-[0_0_15px_rgba(0,255,65,0.6)]" size={48} />
          <h1 className="text-3xl md:text-4xl font-extrabold text-ghost-green drop-shadow-[0_0_15px_rgba(0,255,65,0.4)]">
            Poltergeist QA
          </h1>
          <span className="text-gray-400 text-lg md:text-xl ml-3">Chaos Scanner</span>
        </div>
      </header>
      
      <main className="container mx-auto px-4 md:px-8 py-16 relative z-10 min-h-[calc(100vh-250px)]">
        {children}
      </main>
      
      <footer className="relative backdrop-blur-xl bg-black/70 border-t-2 border-white/20 mt-20 z-20">
        <div className="container mx-auto px-8 py-6 text-center text-gray-400 text-base md:text-lg">
          Summon chaos. Find bugs. Ship confidence.
        </div>
      </footer>
    </div>
  );
};

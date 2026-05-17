'use client';
import React, { useEffect, useState } from 'react';
import AppLogo from '@/components/ui/AppLogo';

interface SplashScreenProps {
  onComplete: () => void;
}

export default function SplashScreen({ onComplete }: SplashScreenProps) {
  const [phase, setPhase] = useState<'logo' | 'typewriter' | 'fade'>('logo');
  const [displayedText, setDisplayedText] = useState('');
  const fullText = 'BrainBuzz Kids';

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('typewriter'), 800);
    return () => clearTimeout(t1);
  }, []);

  useEffect(() => {
    if (phase !== 'typewriter') return;
    let i = 0;
    const interval = setInterval(() => {
      if (i < fullText.length) {
        setDisplayedText(fullText.slice(0, i + 1));
        i++;
      } else {
        clearInterval(interval);
        setTimeout(() => setPhase('fade'), 600);
      }
    }, 80);
    return () => clearInterval(interval);
  }, [phase]);

  useEffect(() => {
    if (phase === 'fade') {
      const t = setTimeout(() => onComplete(), 800);
      return () => clearTimeout(t);
    }
  }, [phase, onComplete]);

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center transition-opacity duration-700 ${
        phase === 'fade' ? 'opacity-0' : 'opacity-100'
      }`}
      style={{ background: 'linear-gradient(135deg, #4C1D95 0%, #7C3AED 40%, #EC4899 100%)' }}
    >
      {/* Animated background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-10 w-64 h-64 blob-purple float-anim opacity-60" />
        <div className="absolute bottom-20 right-10 w-80 h-80 blob-amber float-anim-slow opacity-50" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 blob-pink opacity-30" />
      </div>

      {/* Stars decoration */}
      {[
        { top: '15%', left: '20%', size: 'text-2xl' },
        { top: '25%', right: '15%', size: 'text-xl' },
        { bottom: '30%', left: '12%', size: 'text-3xl' },
        { bottom: '20%', right: '20%', size: 'text-2xl' },
        { top: '60%', left: '5%', size: 'text-xl' },
        { top: '10%', right: '30%', size: 'text-2xl' },
      ].map((star, i) => (
        <span
          key={`splash-star-${i}`}
          className="absolute opacity-70 float-anim"
          style={{ ...star, animationDelay: `${i * 0.4}s` }}
        >
          ✨
        </span>
      ))}

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center gap-6">
        {/* Logo */}
        <div className={`transition-all duration-500 ${phase === 'logo' ? 'scale-100 opacity-100' : 'scale-90 opacity-100'}`}>
          <div className="w-24 h-24 rounded-3xl bg-white/20 backdrop-blur-sm flex items-center justify-center shadow-glow float-anim">
            <AppLogo size={64} />
          </div>
        </div>

        {/* Title with typewriter */}
        <div className="text-center">
          <h1 className="text-5xl md:text-6xl font-extrabold text-white splash-glow min-h-[1.2em] tracking-tight">
            {phase === 'logo' ? (
              <span className="opacity-0">BrainBuzz Kids</span>
            ) : (
              <span>
                {displayedText}
                {phase === 'typewriter' && <span className="animate-blink">|</span>}
              </span>
            )}
          </h1>
          <p className="text-white/80 text-lg mt-2 font-medium">
            Belajar Seru, Berprestasi Lebih! 🚀
          </p>
        </div>

        {/* Loading bar */}
        <div className="w-48 h-2 bg-white/20 rounded-full overflow-hidden mt-4">
          <div
            className="h-full bg-white rounded-full transition-all duration-1500"
            style={{
              width: phase === 'logo' ? '30%' : phase === 'typewriter' ? '80%' : '100%',
              transition: 'width 1.2s ease',
            }}
          />
        </div>

        {/* Loading dots */}
        <div className="flex gap-2">
          {[0, 1, 2].map((i) => (
            <div
              key={`dot-${i}`}
              className="w-2 h-2 bg-white/60 rounded-full animate-bounce"
              style={{ animationDelay: `${i * 0.15}s` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
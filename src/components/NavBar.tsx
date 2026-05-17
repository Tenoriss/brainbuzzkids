'use client';
import React, { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import AppLogo from '@/components/ui/AppLogo';
import { getPlayer, savePlayer } from '@/lib/localStorage';
import type { PlayerData } from '@/lib/localStorage';

export default function NavBar() {
  const router = useRouter();
  const pathname = usePathname();
  const [player, setPlayer] = useState<PlayerData | null>(null);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const p = getPlayer();
    if (p) {
      setPlayer(p);
      setIsDark(p.theme === 'dark');
      if (p.theme === 'dark') {
        document.documentElement.classList.add('dark');
      }
    }
  }, []);

  const toggleDark = () => {
    const newDark = !isDark;
    setIsDark(newDark);
    if (newDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    if (player) {
      const updated = { ...player, theme: newDark ? 'dark' as const : 'light' as const };
      savePlayer(updated);
      setPlayer(updated);
    }
  };

  const navLinks = [
    { href: '/', label: 'Beranda', emoji: '🏠' },
    { href: '/dashboard', label: 'Dashboard', emoji: '📊' },
    { href: '/quiz-page', label: 'Main Kuis', emoji: '🎮' },
  ];

  return (
    <nav className="sticky top-0 z-40 w-full bg-card/80 backdrop-blur-md border-b border-border shadow-sm">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 xl:px-10 h-16 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => router.push('/')}
          className="flex items-center gap-2 btn-bounce"
          aria-label="Ke halaman utama"
        >
          <AppLogo size={36} />
          <span className="font-extrabold text-lg text-gradient-primary hidden sm:block">
            BrainBuzz Kids
          </span>
        </button>

        {/* Nav links */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <button
              key={`nav-${link.href}`}
              onClick={() => router.push(link.href)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 btn-bounce ${
                pathname === link.href
                  ? 'bg-primary text-primary-foreground shadow-glow'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              }`}
            >
              <span>{link.emoji}</span>
              <span>{link.label}</span>
            </button>
          ))}
        </div>

        {/* Right side */}
        <div className="flex items-center gap-3">
          {/* Player info */}
          {player && (
            <div className="hidden sm:flex items-center gap-2 bg-muted/60 rounded-xl px-3 py-1.5">
              <span className="text-lg">{player.avatar}</span>
              <div className="text-xs">
                <p className="font-bold text-foreground leading-tight">{player.name}</p>
                <p className="text-muted-foreground">Lv.{player.level} · {player.xp} XP</p>
              </div>
              <div className="flex items-center gap-0.5 ml-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span
                    key={`nav-heart-${i}`}
                    className={`text-sm transition-all ${i < player.lives ? 'opacity-100' : 'opacity-20'}`}
                  >
                    ❤️
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Dark mode toggle */}
          <button
            onClick={toggleDark}
            className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center text-lg btn-bounce hover:bg-primary/10 transition-colors"
            aria-label={isDark ? 'Mode terang' : 'Mode gelap'}
          >
            {isDark ? '☀️' : '🌙'}
          </button>

          {/* Mobile menu */}
          <div className="md:hidden flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                key={`mobile-nav-${link.href}`}
                onClick={() => router.push(link.href)}
                className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl btn-bounce transition-all ${
                  pathname === link.href ? 'bg-primary text-primary-foreground' : 'bg-muted'
                }`}
                aria-label={link.label}
              >
                {link.emoji}
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
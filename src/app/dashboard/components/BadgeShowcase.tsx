'use client';
import React from 'react';
import { BADGES } from '@/lib/quizData';

interface BadgeShowcaseProps {
  playerBadges: string[];
}

export default function BadgeShowcase({ playerBadges }: BadgeShowcaseProps) {
  return (
    <div className="bg-card rounded-3xl shadow-card p-5 border border-border card-glow">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-extrabold text-foreground">🏅 Koleksi Badge</h3>
        <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-full">
          {playerBadges.length}/{BADGES.length} didapat
        </span>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3">
        {BADGES.map((badge) => {
          const unlocked = playerBadges.includes(badge.id);
          return (
            <div
              key={`badge-${badge.id}`}
              className={`relative flex flex-col items-center gap-1.5 p-3 rounded-2xl border-2 transition-all ${
                unlocked
                  ? `bg-gradient-to-br ${badge.color} border-transparent text-white shadow-md badge-unlock`
                  : 'bg-muted/40 border-border opacity-50 grayscale'
              }`}
            >
              <span className={`text-3xl ${unlocked ? 'float-anim' : ''}`}>{badge.emoji}</span>
              <p className={`text-xs font-extrabold text-center leading-tight ${unlocked ? 'text-white' : 'text-muted-foreground'}`}>
                {badge.name}
              </p>
              <p className={`text-xs text-center leading-tight ${unlocked ? 'text-white/80' : 'text-muted-foreground/60'}`}>
                {badge.desc}
              </p>
              {unlocked && (
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-400 rounded-full flex items-center justify-center text-white text-xs shadow-sm">
                  ✓
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
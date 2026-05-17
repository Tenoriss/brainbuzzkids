'use client';
import React from 'react';
import { type Category } from '@/lib/quizData';

interface CategorySelectorProps {
  categories: Category[];
  playerLives: number;
  categoryScores: Record<string, number>;
  onSelect: (cat: Category) => void;
}

export default function CategorySelector({ categories, playerLives, categoryScores, onSelect }: CategorySelectorProps) {
  return (
    <div className="max-w-3xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-extrabold text-foreground mb-2">🎮 Pilih Kategori Kuis</h1>
        <p className="text-muted-foreground">Pilih topik yang ingin kamu pelajari hari ini!</p>
        {playerLives <= 0 && (
          <div className="mt-3 inline-flex items-center gap-2 bg-red-50 dark:bg-red-900/20 rounded-2xl px-4 py-2 border border-red-200 dark:border-red-800">
            <span className="text-xl">💔</span>
            <span className="text-sm font-bold text-danger">Nyawa habis! Kembali ke dashboard untuk isi ulang.</span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map((cat) => {
          const catScore = categoryScores[cat.id] ?? 0;
          const disabled = playerLives <= 0;
          return (
            <button
              key={`catsel-${cat.id}`}
              onClick={() => !disabled && onSelect(cat)}
              disabled={disabled}
              className={`relative flex flex-col items-center gap-3 p-6 rounded-3xl border-2 text-white transition-all btn-bounce shadow-md ${
                disabled
                  ? 'opacity-40 cursor-not-allowed border-transparent' :'cursor-pointer border-transparent card-glow-hover'
              } bg-gradient-to-br ${cat.bgGradient}`}
            >
              <span className="text-5xl float-anim">{cat.emoji}</span>
              <div className="text-center">
                <p className="text-lg font-extrabold">{cat.name}</p>
                <p className="text-sm opacity-80 mt-0.5">{cat.description}</p>
              </div>
              <div className="flex items-center gap-2 text-xs font-bold bg-black/20 rounded-full px-3 py-1">
                <span>10 soal</span>
                <span>·</span>
                <span>15 detik/soal</span>
              </div>
              {catScore > 0 && (
                <div className="absolute top-3 right-3 bg-white/20 rounded-full px-2 py-0.5 text-xs font-extrabold">
                  🏆 {catScore}
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
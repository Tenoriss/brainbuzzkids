'use client';
import React, { useEffect, useRef } from 'react';
import type { SessionResult } from './QuizClient';
import type { PlayerData } from '@/lib/localStorage';
import { BADGES } from '@/lib/quizData';
import { XP_PER_LEVEL } from '@/lib/localStorage';

interface QuizResultProps {
  result: SessionResult;
  player: PlayerData;
  onPlayAgain: () => void;
  onBackToDashboard: () => void;
  onSelectCategory: () => void;
}

export default function QuizResult({ result, player, onPlayAgain, onBackToDashboard, onSelectCategory }: QuizResultProps) {
  const confettiRef = useRef(false);

  useEffect(() => {
    if (confettiRef.current) return;
    if (result.correct >= 7) {
      confettiRef.current = true;
      // Backend integration point: replace with real confetti library call
      import('canvas-confetti').then((mod) => {
        const confetti = mod.default;
        confetti({
          particleCount: 120,
          spread: 80,
          origin: { y: 0.4 },
          colors: ['#7C3AED', '#EC4899', '#F59E0B', '#10B981', '#3B82F6'],
        });
        setTimeout(() => {
          confetti({
            particleCount: 60,
            angle: 60,
            spread: 55,
            origin: { x: 0, y: 0.6 },
          });
          confetti({
            particleCount: 60,
            angle: 120,
            spread: 55,
            origin: { x: 1, y: 0.6 },
          });
        }, 300);
      });
    }
  }, [result.correct]);

  const accuracy = Math.round((result.correct / (result.correct + result.wrong + result.timeout)) * 100) || 0;
  const xpInLevel = player.xp % XP_PER_LEVEL;
  const xpProgress = (xpInLevel / XP_PER_LEVEL) * 100;

  const getGrade = () => {
    if (accuracy >= 90) return { label: 'Luar Biasa!', emoji: '🏆', color: 'text-amber-500' };
    if (accuracy >= 70) return { label: 'Bagus!', emoji: '🌟', color: 'text-emerald-500' };
    if (accuracy >= 50) return { label: 'Cukup Baik!', emoji: '👍', color: 'text-blue-500' };
    return { label: 'Terus Berlatih!', emoji: '💪', color: 'text-violet-500' };
  };

  const grade = getGrade();

  return (
    <div className="max-w-2xl mx-auto fade-in-up">
      {/* Result header */}
      <div className="bg-card rounded-3xl shadow-card p-8 border border-border mb-5 text-center">
        <div className="text-6xl mb-3 float-anim">{grade.emoji}</div>
        <h1 className={`text-3xl font-extrabold mb-1 ${grade.color}`}>{grade.label}</h1>
        <p className="text-muted-foreground text-sm">
          Kuis {result.category.name} selesai!
        </p>

        {/* Score big display */}
        <div className="mt-6 mb-4">
          <div className="text-6xl font-extrabold text-gradient-primary tabular-nums">{result.score}</div>
          <p className="text-muted-foreground text-sm font-medium mt-1">Total Poin</p>
        </div>

        {/* XP earned badge */}
        <div className="inline-flex items-center gap-2 bg-violet-100 dark:bg-violet-900/30 text-primary rounded-full px-4 py-2 font-extrabold text-sm">
          <span>⚡</span>
          <span>+{result.xpEarned} XP didapat!</span>
        </div>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
        {[
          { label: 'Benar', value: result.correct, emoji: '✅', color: 'from-emerald-400 to-emerald-600', textColor: 'text-white' },
          { label: 'Salah', value: result.wrong, emoji: '❌', color: 'from-red-400 to-red-600', textColor: 'text-white' },
          { label: 'Timeout', value: result.timeout, emoji: '⏰', color: 'from-amber-400 to-orange-500', textColor: 'text-white' },
          { label: 'Akurasi', value: `${accuracy}%`, emoji: '🎯', color: 'from-blue-400 to-blue-600', textColor: 'text-white' },
        ].map((stat) => (
          <div
            key={`res-stat-${stat.label}`}
            className={`bg-gradient-to-br ${stat.color} rounded-2xl p-4 text-center shadow-md`}
          >
            <p className="text-2xl">{stat.emoji}</p>
            <p className={`text-2xl font-extrabold ${stat.textColor} tabular-nums`}>{stat.value}</p>
            <p className={`text-xs font-semibold ${stat.textColor} opacity-90`}>{stat.label}</p>
          </div>
        ))}
      </div>

      {/* XP Progress */}
      <div className="bg-card rounded-3xl shadow-card p-5 border border-border mb-5">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-extrabold text-foreground">📈 Progress Level</h3>
          <span className="text-sm font-extrabold text-primary">Level {player.level}</span>
        </div>
        <div className="w-full h-4 bg-muted rounded-full overflow-hidden mb-2">
          <div
            className="h-full bg-gradient-to-r from-violet-500 to-pink-500 rounded-full xp-fill"
            style={{ width: `${xpProgress}%` }}
          />
        </div>
        <div className="flex justify-between text-xs text-muted-foreground font-medium">
          <span>{xpInLevel} / {XP_PER_LEVEL} XP</span>
          <span>{XP_PER_LEVEL - xpInLevel} XP lagi ke Level {player.level + 1}</span>
        </div>
      </div>

      {/* New badges */}
      {result.newBadges.length > 0 && (
        <div className="bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 rounded-3xl p-5 border border-amber-200 dark:border-amber-800 mb-5">
          <h3 className="font-extrabold text-foreground mb-3 flex items-center gap-2">
            <span className="text-xl">🏅</span>
            Badge Baru Terbuka!
          </h3>
          <div className="flex flex-wrap gap-3">
            {result.newBadges.map((badgeId) => {
              const badge = BADGES.find((b) => b.id === badgeId);
              if (!badge) return null;
              return (
                <div
                  key={`new-badge-${badgeId}`}
                  className={`flex items-center gap-2 bg-gradient-to-br ${badge.color} text-white rounded-2xl px-4 py-2 shadow-md badge-unlock`}
                >
                  <span className="text-2xl">{badge.emoji}</span>
                  <div>
                    <p className="text-sm font-extrabold">{badge.name}</p>
                    <p className="text-xs opacity-80">{badge.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Action buttons */}
      <div className="flex flex-col sm:flex-row gap-3">
        <button
          onClick={onPlayAgain}
          className="flex-1 py-4 rounded-2xl bg-gradient-to-r from-violet-500 to-pink-500 text-white font-extrabold text-base shadow-glow btn-bounce hover:shadow-lg transition-all"
        >
          🔄 Main Lagi!
        </button>
        <button
          onClick={onSelectCategory}
          className="flex-1 py-4 rounded-2xl bg-gradient-to-r from-cyan-400 to-blue-500 text-white font-extrabold text-base shadow-card btn-bounce hover:shadow-lg transition-all"
        >
          🎮 Ganti Kategori
        </button>
        <button
          onClick={onBackToDashboard}
          className="flex-1 py-4 rounded-2xl bg-card border-2 border-border text-foreground font-extrabold text-base btn-bounce hover:bg-muted transition-all"
        >
          🏠 Dashboard
        </button>
      </div>
    </div>
  );
}
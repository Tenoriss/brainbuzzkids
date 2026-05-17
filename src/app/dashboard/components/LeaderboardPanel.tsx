'use client';
import React from 'react';
import type { LeaderboardEntry } from '@/lib/localStorage';

interface LeaderboardPanelProps {
  leaderboard: LeaderboardEntry[];
  currentPlayerName: string;
}

const rankEmoji = ['🥇', '🥈', '🥉'];

export default function LeaderboardPanel({ leaderboard, currentPlayerName }: LeaderboardPanelProps) {
  return (
    <div className="bg-card rounded-3xl shadow-card p-5 border border-border card-glow">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-extrabold text-foreground">🏆 Leaderboard</h3>
        <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-full">Top {leaderboard.length}</span>
      </div>

      {leaderboard.length === 0 ? (
        <div className="text-center py-6">
          <p className="text-3xl mb-2">🏆</p>
          <p className="text-sm font-semibold text-foreground">Belum ada pemain</p>
          <p className="text-xs text-muted-foreground mt-1">Jadilah yang pertama!</p>
        </div>
      ) : (
        <div className="flex flex-col gap-2">
          {leaderboard.map((entry, i) => {
            const isCurrentPlayer = entry.name === currentPlayerName;
            const rank = i + 1;
            return (
              <div
                key={`lb-${entry.name}-${i}`}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-2xl transition-all ${
                  isCurrentPlayer
                    ? 'bg-primary/10 border-2 border-primary/30'
                    : i < 3
                    ? 'bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800' :'bg-muted/40 border border-border'
                }`}
              >
                <span className="text-lg font-extrabold w-6 text-center flex-shrink-0">
                  {rank <= 3 ? rankEmoji[rank - 1] : `${rank}.`}
                </span>
                <span className="text-xl flex-shrink-0">{entry.avatar}</span>
                <div className="flex-1 min-w-0">
                  <p className={`text-sm font-extrabold truncate ${isCurrentPlayer ? 'text-primary' : 'text-foreground'}`}>
                    {entry.name} {isCurrentPlayer && '(Kamu)'}
                  </p>
                  <p className="text-xs text-muted-foreground">Lv.{entry.level}</p>
                </div>
                <span className="text-sm font-extrabold text-amber-600 tabular-nums flex-shrink-0">
                  {entry.score}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
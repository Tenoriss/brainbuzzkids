'use client';
import React, { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import NavBar from '@/components/NavBar';
import { ToastContainer, addToast } from '@/components/Toast';
import {
  getPlayer,
  savePlayer,
  getLeaderboard,
  computeLives,
  checkBadges,
  XP_PER_LEVEL,
  type PlayerData,
  type LeaderboardEntry,
} from '@/lib/localStorage';
import { categories, BADGES } from '@/lib/quizData';
import SpinWheel from './SpinWheel';
import BadgeShowcase from './BadgeShowcase';
import LeaderboardPanel from './LeaderboardPanel';

export default function DashboardClient() {
  const router = useRouter();
  const [player, setPlayer] = useState<PlayerData | null>(null);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [showSpin, setShowSpin] = useState(false);
  const [dailyCooldown, setDailyCooldown] = useState(0);

  useEffect(() => {
    const p = getPlayer();
    if (!p || !p.name) {
      router.push('/');
      return;
    }
    const refreshed = computeLives(p);
    const withBadges = checkBadges(refreshed);
    savePlayer(withBadges);
    setPlayer(withBadges);
    setLeaderboard(getLeaderboard());

    if (withBadges.theme === 'dark') document.documentElement.classList.add('dark');

    // Daily reward cooldown timer
    const interval = setInterval(() => {
      const today = new Date().toISOString().split('T')[0];
      if (withBadges.dailyRewardDate === today && withBadges.dailyRewardClaimed) {
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        tomorrow.setHours(0, 0, 0, 0);
        setDailyCooldown(Math.max(0, Math.floor((tomorrow.getTime() - Date.now()) / 1000)));
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [router]);

  const claimDailyReward = useCallback(() => {
    if (!player) return;
    const today = new Date().toISOString().split('T')[0];
    if (player.dailyRewardDate === today && player.dailyRewardClaimed) {
      addToast({ type: 'warning', title: 'Sudah diklaim!', message: 'Kembali besok untuk reward baru 🌅' });
      return;
    }
    const xpReward = 50;
    const updated: PlayerData = {
      ...player,
      xp: player.xp + xpReward,
      level: Math.floor((player.xp + xpReward) / XP_PER_LEVEL) + 1,
      dailyRewardClaimed: true,
      dailyRewardDate: today,
      lives: Math.min(5, player.lives + 1),
    };
    savePlayer(updated);
    setPlayer(updated);
    addToast({ type: 'xp', title: `+${xpReward} XP dari Daily Reward!`, message: '+1 nyawa juga didapat 💖', emoji: '🎁' });
  }, [player]);

  const handleSpinReward = useCallback((reward: string, xpAmount: number) => {
    if (!player) return;
    const today = new Date().toISOString().split('T')[0];
    const updated: PlayerData = {
      ...player,
      xp: player.xp + xpAmount,
      level: Math.floor((player.xp + xpAmount) / XP_PER_LEVEL) + 1,
      spinUsed: true,
      spinDate: today,
    };
    savePlayer(updated);
    setPlayer(updated);
    addToast({ type: 'xp', title: `Kamu mendapat: ${reward}!`, message: `+${xpAmount} XP`, emoji: '🎰' });
    setShowSpin(false);
  }, [player]);

  if (!player) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-primary/20 animate-pulse" />
          <p className="text-muted-foreground font-medium">Memuat dashboard...</p>
        </div>
      </div>
    );
  }

  const xpInLevel = player.xp % XP_PER_LEVEL;
  const xpProgress = (xpInLevel / XP_PER_LEVEL) * 100;
  const today = new Date().toISOString().split('T')[0];
  const canClaimDaily = !(player.dailyRewardDate === today && player.dailyRewardClaimed);
  const canSpin = !(player.spinDate === today && player.spinUsed);

  const accuracy = player.quizzesPlayed > 0
    ? Math.round((player.correctAnswers / (player.correctAnswers + player.wrongAnswers)) * 100) || 0
    : 0;

  return (
    <div className="min-h-screen bg-background">
      <NavBar />
      <ToastContainer />

      {/* Spin Wheel Modal */}
      {showSpin && (
        <SpinWheel onClose={() => setShowSpin(false)} onReward={handleSpinReward} />
      )}

      <main className="max-w-screen-2xl mx-auto px-4 sm:px-6 xl:px-10 py-6">
        {/* Top greeting */}
        <div className="mb-6">
          <h1 className="text-2xl font-extrabold text-foreground">
            Halo, {player.name}! {player.avatar}
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            {player.streak > 0 ? `🔥 Streak ${player.streak} hari berturut-turut! Pertahankan!` : 'Mulai petualangan belajarmu hari ini! 🚀'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {/* ===== LEFT COLUMN (Player Card + Stats + Daily) ===== */}
          <div className="lg:col-span-1 flex flex-col gap-4">
            {/* Player Profile Card */}
            <div className="bg-card rounded-3xl shadow-card p-5 border border-border card-glow">
              <div className="flex flex-col items-center gap-3">
                <div className="relative">
                  <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-violet-400 to-pink-400 flex items-center justify-center text-5xl shadow-glow">
                    {player.avatar}
                  </div>
                  <div className="absolute -bottom-1 -right-1 bg-amber-400 text-white text-xs font-extrabold px-2 py-0.5 rounded-full shadow-sm">
                    Lv.{player.level}
                  </div>
                </div>
                <div className="text-center">
                  <h2 className="text-lg font-extrabold text-foreground">{player.name}</h2>
                  <p className="text-xs text-muted-foreground">
                    {BADGES.filter(b => player.badges.includes(b.id)).length} badge · {player.quizzesPlayed} kuis
                  </p>
                </div>

                {/* Lives */}
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span
                      key={`dash-heart-${i}`}
                      className={`text-xl transition-all duration-300 ${i < player.lives ? 'opacity-100 heart-beat' : 'opacity-20 grayscale'}`}
                    >
                      ❤️
                    </span>
                  ))}
                  <span className="text-xs text-muted-foreground ml-1 font-medium">{player.lives}/5</span>
                </div>

                {/* XP Bar */}
                <div className="w-full">
                  <div className="flex justify-between text-xs font-semibold mb-1.5">
                    <span className="text-muted-foreground">XP Level {player.level}</span>
                    <span className="text-primary">{xpInLevel}/{XP_PER_LEVEL}</span>
                  </div>
                  <div className="w-full h-3 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-violet-500 to-pink-500 rounded-full xp-fill"
                      style={{ width: `${xpProgress}%` }}
                    />
                  </div>
                  <p className="text-center text-xs text-muted-foreground mt-1">
                    Total {player.xp} XP
                  </p>
                </div>

                {/* Streak */}
                {player.streak > 0 && (
                  <div className="flex items-center gap-2 w-full bg-orange-50 dark:bg-orange-900/20 rounded-2xl px-3 py-2 border border-orange-200 dark:border-orange-800">
                    <span className="text-2xl streak-fire">🔥</span>
                    <div>
                      <p className="text-xs font-extrabold text-orange-700 dark:text-orange-400">{player.streak} Hari Streak!</p>
                      <p className="text-xs text-orange-600/70 dark:text-orange-500/70">Jangan sampai putus!</p>
                    </div>
                  </div>
                )}

                {/* Edit profile button */}
                <button
                  onClick={() => router.push('/')}
                  className="w-full py-2 rounded-xl border-2 border-border text-sm font-semibold text-muted-foreground hover:bg-muted hover:text-foreground transition-all btn-bounce"
                >
                  ✏️ Edit Profil
                </button>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="bg-card rounded-3xl shadow-card p-4 border border-border card-glow">
              <h3 className="font-extrabold text-sm text-foreground mb-3">📊 Statistik Kamu</h3>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { label: 'Skor Tertinggi', value: player.highScore, emoji: '🏆', color: 'text-amber-600' },
                  { label: 'Total Skor', value: player.totalScore, emoji: '⭐', color: 'text-violet-600' },
                  { label: 'Jawaban Benar', value: player.correctAnswers, emoji: '✅', color: 'text-emerald-600' },
                  { label: 'Akurasi', value: `${accuracy}%`, emoji: '🎯', color: 'text-blue-600' },
                ].map((stat) => (
                  <div key={`stat-${stat.label}`} className="bg-muted/50 rounded-2xl p-2.5 text-center">
                    <p className="text-base">{stat.emoji}</p>
                    <p className={`text-lg font-extrabold ${stat.color} tabular-nums`}>{stat.value}</p>
                    <p className="text-xs text-muted-foreground font-medium leading-tight">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Daily Reward */}
            <div className={`rounded-3xl p-4 border shadow-card ${canClaimDaily ? 'bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 border-amber-200 dark:border-amber-800' : 'bg-card border-border'}`}>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xl">🎁</span>
                <h3 className="font-extrabold text-sm text-foreground">Hadiah Harian</h3>
              </div>
              {canClaimDaily ? (
                <>
                  <p className="text-xs text-muted-foreground mb-3">+50 XP + 1 nyawa menantimu!</p>
                  <button
                    onClick={claimDailyReward}
                    className="w-full py-2.5 rounded-2xl bg-gradient-to-r from-amber-400 to-orange-500 text-white font-extrabold text-sm shadow-glow-amber btn-bounce hover:shadow-lg transition-all"
                  >
                    🎁 Ambil Sekarang!
                  </button>
                </>
              ) : (
                <>
                  <p className="text-xs text-muted-foreground mb-2">Sudah diklaim hari ini ✅</p>
                  <div className="text-center">
                    <p className="text-xs text-muted-foreground">Kembali besok</p>
                    <p className="text-lg font-extrabold text-foreground tabular-nums">
                      {Math.floor(dailyCooldown / 3600).toString().padStart(2, '0')}:
                      {Math.floor((dailyCooldown % 3600) / 60).toString().padStart(2, '0')}:
                      {(dailyCooldown % 60).toString().padStart(2, '0')}
                    </p>
                  </div>
                </>
              )}
            </div>

            {/* Spin Wheel */}
            <div className={`rounded-3xl p-4 border shadow-card ${canSpin ? 'bg-gradient-to-br from-violet-50 to-pink-50 dark:from-violet-900/20 dark:to-pink-900/20 border-violet-200 dark:border-violet-800' : 'bg-card border-border'}`}>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xl">🎰</span>
                <h3 className="font-extrabold text-sm text-foreground">Putar Roda Hadiah</h3>
              </div>
              {canSpin ? (
                <>
                  <p className="text-xs text-muted-foreground mb-3">Putar sekali per hari untuk bonus XP!</p>
                  <button
                    onClick={() => setShowSpin(true)}
                    className="w-full py-2.5 rounded-2xl bg-gradient-to-r from-violet-500 to-pink-500 text-white font-extrabold text-sm shadow-glow btn-bounce hover:shadow-lg transition-all"
                  >
                    🎰 Putar Sekarang!
                  </button>
                </>
              ) : (
                <p className="text-xs text-muted-foreground">Sudah diputar hari ini ✅ Kembali besok!</p>
              )}
            </div>
          </div>

          {/* ===== MIDDLE COLUMN (Categories) ===== */}
          <div className="lg:col-span-1 xl:col-span-2 flex flex-col gap-4">
            <div className="bg-card rounded-3xl shadow-card p-5 border border-border card-glow">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-extrabold text-foreground">🎮 Pilih Kategori</h3>
                <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-full">6 kategori</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {categories.map((cat) => {
                  const catScore = player.categoryScores[cat.id] ?? 0;
                  return (
                    <button
                      key={`cat-${cat.id}`}
                      onClick={() => {
                        if (player.lives <= 0) {
                          addToast({ type: 'error', title: 'Nyawa habis!', message: 'Tunggu isi ulang atau klaim daily reward 💖' });
                          return;
                        }
                        router.push(`/quiz-page?category=${cat.id}`);
                      }}
                      className={`relative flex items-center gap-3 p-4 rounded-2xl border-2 text-left transition-all btn-bounce card-glow-hover ${
                        player.lives <= 0
                          ? 'border-border opacity-50 cursor-not-allowed' :'border-transparent hover:border-primary/30 cursor-pointer'
                      } bg-gradient-to-br ${cat.bgGradient} text-white shadow-md`}
                    >
                      <span className="text-3xl flex-shrink-0">{cat.emoji}</span>
                      <div className="flex-1 min-w-0">
                        <p className="font-extrabold text-sm leading-tight">{cat.name}</p>
                        <p className="text-xs opacity-80 leading-tight mt-0.5">{cat.description}</p>
                        {catScore > 0 && (
                          <p className="text-xs font-bold mt-1 opacity-90">
                            Skor terbaik: {catScore} ⭐
                          </p>
                        )}
                      </div>
                      <div className="flex-shrink-0 w-8 h-8 bg-white/20 rounded-xl flex items-center justify-center">
                        <span className="text-sm">▶</span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {player.lives <= 0 && (
                <div className="mt-3 bg-red-50 dark:bg-red-900/20 rounded-2xl p-3 border border-red-200 dark:border-red-800 flex items-center gap-2">
                  <span className="text-xl">💔</span>
                  <div>
                    <p className="text-sm font-bold text-danger">Nyawa habis!</p>
                    <p className="text-xs text-muted-foreground">Nyawa akan terisi otomatis setiap 30 menit, atau klaim Daily Reward.</p>
                  </div>
                </div>
              )}
            </div>

            {/* Badge Showcase */}
            <BadgeShowcase playerBadges={player.badges} />
          </div>

          {/* ===== RIGHT COLUMN (Leaderboard) ===== */}
          <div className="lg:col-span-1 xl:col-span-1 flex flex-col gap-4">
            <LeaderboardPanel leaderboard={leaderboard} currentPlayerName={player.name} />

            {/* Tips card */}
            <div className="bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20 rounded-3xl p-4 border border-cyan-200 dark:border-cyan-800 shadow-card">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xl">💡</span>
                <h3 className="font-extrabold text-sm text-foreground">Tips Hari Ini</h3>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Jawab soal dengan cepat untuk mendapat bonus poin! Timer 15 detik — semakin cepat semakin baik. Jangan lupa klaim daily reward setiap hari! 🎯
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
'use client';
import React, { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import SplashScreen from '@/components/SplashScreen';
import { ToastContainer, addToast } from '@/components/Toast';
import {
  getPlayer,
  savePlayer,
  defaultPlayer,
  checkAndUpdateStreak,
  updateLeaderboard,
  type PlayerData,
} from '@/lib/localStorage';
import { AVATARS } from '@/lib/quizData';
import AppLogo from '@/components/ui/AppLogo';

interface LoginForm {
  name: string;
}

export default function LandingClient() {
  const router = useRouter();
  const [splashDone, setSplashDone] = useState(false);
  const [existingPlayer, setExistingPlayer] = useState<PlayerData | null>(null);
  const [showAvatarPicker, setShowAvatarPicker] = useState(false);
  const [selectedAvatar, setSelectedAvatar] = useState('🦁');
  const [isLoading, setIsLoading] = useState(false);

  const { register, handleSubmit, formState: { errors }, setValue } = useForm<LoginForm>();

  useEffect(() => {
    const p = getPlayer();
    if (p && p.name) {
      setExistingPlayer(p);
      setSelectedAvatar(p.avatar);
      setValue('name', p.name);
      if (p.theme === 'dark') document.documentElement.classList.add('dark');
    }
  }, [setValue]);

  const handleSplashComplete = useCallback(() => {
    setSplashDone(true);
  }, []);

  const onSubmit = (data: LoginForm) => {
    setIsLoading(true);
    setTimeout(() => {
      let player: PlayerData;
      if (existingPlayer && existingPlayer.name === data.name.trim()) {
        player = checkAndUpdateStreak({ ...existingPlayer, avatar: selectedAvatar });
      } else {
        player = {
          ...defaultPlayer,
          name: data.name.trim(),
          avatar: selectedAvatar,
          livesLastRefill: Date.now(),
        };
        player = checkAndUpdateStreak(player);
      }
      savePlayer(player);
      updateLeaderboard(player);
      addToast({ type: 'success', title: `Selamat datang, ${player.name}! 🎉`, message: 'Siap untuk berpetualang?' });
      setIsLoading(false);
      setTimeout(() => router.push('/dashboard'), 600);
    }, 800);
  };

  const handleContinue = () => {
    if (!existingPlayer) return;
    setIsLoading(true);
    const updated = checkAndUpdateStreak(existingPlayer);
    savePlayer(updated);
    setTimeout(() => router.push('/dashboard'), 400);
  };

  const features = [
    { emoji: '🔢', label: 'Matematika' },
    { emoji: '🔬', label: 'IPA' },
    { emoji: '📚', label: 'Bahasa Indonesia' },
    { emoji: '🌍', label: 'Pengetahuan Umum' },
    { emoji: '🎨', label: 'Tebak Gambar' },
    { emoji: '🧩', label: 'Logika Anak' },
  ];

  return (
    <>
      {!splashDone && <SplashScreen onComplete={handleSplashComplete} />}
      <ToastContainer />

      <div
        className={`min-h-screen relative overflow-hidden transition-opacity duration-500 ${splashDone ? 'opacity-100' : 'opacity-0'}`}
        style={{ background: 'linear-gradient(135deg, #EDE9FE 0%, #F0F4FF 40%, #FCE7F3 100%)' }}
      >
        {/* Background blobs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-20 -left-20 w-96 h-96 blob-purple float-anim opacity-40" />
          <div className="absolute top-1/3 -right-20 w-80 h-80 blob-amber float-anim-slow opacity-30" />
          <div className="absolute -bottom-10 left-1/3 w-72 h-72 blob-pink opacity-25" />
        </div>

        {/* Floating emoji decorations */}
        {[
          { emoji: '⭐', top: '8%', left: '5%' },
          { emoji: '🚀', top: '15%', right: '8%' },
          { emoji: '💡', bottom: '30%', left: '3%' },
          { emoji: '🏆', bottom: '15%', right: '5%' },
          { emoji: '📖', top: '50%', left: '2%' },
          { emoji: '🎯', top: '40%', right: '3%' },
        ].map((item, i) => (
          <span
            key={`deco-${i}`}
            className="absolute text-3xl opacity-60 float-anim hidden md:block"
            style={{ top: item.top, left: item.left, right: item.right, bottom: item.bottom, animationDelay: `${i * 0.6}s` }}
          >
            {item.emoji}
          </span>
        ))}

        <div className="relative z-10 min-h-screen flex flex-col">
          {/* Header */}
          <header className="flex items-center justify-center pt-8 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-2xl bg-white/70 backdrop-blur-sm flex items-center justify-center shadow-card float-anim">
                <AppLogo size={44} />
              </div>
              <div>
                <h1 className="text-3xl font-extrabold text-gradient-primary leading-tight">BrainBuzz Kids</h1>
                <p className="text-sm text-muted-foreground font-medium">Belajar Seru, Berprestasi Lebih! ✨</p>
              </div>
            </div>
          </header>

          {/* Main content */}
          <main className="flex-1 flex flex-col lg:flex-row items-center justify-center gap-8 px-4 py-6 max-w-screen-xl mx-auto w-full">
            {/* Left: Illustration area */}
            <div className="flex-1 flex flex-col items-center justify-center gap-6 max-w-md">
              {/* Hero illustration */}
              <div className="relative">
                <div className="w-48 h-48 rounded-full bg-gradient-to-br from-violet-400 to-pink-400 flex items-center justify-center shadow-glow float-anim text-8xl">
                  🎓
                </div>
                <div className="absolute -top-2 -right-2 w-12 h-12 bg-amber-400 rounded-full flex items-center justify-center text-2xl shadow-glow-amber animate-bounce">
                  ⭐
                </div>
                <div className="absolute -bottom-2 -left-2 w-10 h-10 bg-emerald-400 rounded-full flex items-center justify-center text-xl shadow-card animate-pulse">
                  💚
                </div>
              </div>

              <div className="text-center">
                <h2 className="text-2xl font-extrabold text-foreground leading-tight">
                  Asah Otakmu,<br />
                  <span className="text-gradient-primary">Raih Prestasi!</span>
                </h2>
                <p className="text-muted-foreground text-sm mt-2 leading-relaxed">
                  Jawab soal seru dari 6 kategori berbeda,<br />
                  kumpulkan XP dan raih badge kehormatan!
                </p>
              </div>

              {/* Feature pills */}
              <div className="flex flex-wrap gap-2 justify-center">
                {features.map((f) => (
                  <span
                    key={`feat-${f.label}`}
                    className="flex items-center gap-1.5 bg-white/80 backdrop-blur-sm px-3 py-1.5 rounded-full text-xs font-semibold text-foreground shadow-sm border border-border"
                  >
                    {f.emoji} {f.label}
                  </span>
                ))}
              </div>

              {/* Stats */}
              <div className="flex gap-4">
                {[
                  { num: '6', label: 'Kategori' },
                  { num: '70+', label: 'Soal' },
                  { num: '7', label: 'Badge' },
                ].map((stat) => (
                  <div key={`stat-${stat.label}`} className="text-center bg-white/70 rounded-2xl px-4 py-2 shadow-sm border border-border">
                    <p className="text-2xl font-extrabold text-gradient-primary">{stat.num}</p>
                    <p className="text-xs text-muted-foreground font-medium">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Login card */}
            <div className="w-full max-w-sm">
              <div className="bg-card/90 backdrop-blur-md rounded-3xl shadow-card p-8 border border-border">
                {existingPlayer ? (
                  /* Returning player */
                  <div className="flex flex-col items-center gap-5">
                    <div className="text-6xl float-anim">{existingPlayer.avatar}</div>
                    <div className="text-center">
                      <p className="text-sm text-muted-foreground font-medium">Selamat datang kembali!</p>
                      <h3 className="text-2xl font-extrabold text-foreground">{existingPlayer.name}</h3>
                      <div className="flex items-center justify-center gap-3 mt-2">
                        <span className="bg-primary/10 text-primary text-xs font-bold px-3 py-1 rounded-full">
                          Lv.{existingPlayer.level}
                        </span>
                        <span className="bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400 text-xs font-bold px-3 py-1 rounded-full">
                          {existingPlayer.xp} XP
                        </span>
                        <span className="bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400 text-xs font-bold px-3 py-1 rounded-full">
                          {existingPlayer.lives} ❤️
                        </span>
                      </div>
                    </div>

                    {existingPlayer.streak > 0 && (
                      <div className="flex items-center gap-2 bg-orange-100 dark:bg-orange-900/20 rounded-2xl px-4 py-2 border border-orange-200 dark:border-orange-800">
                        <span className="text-xl streak-fire">🔥</span>
                        <span className="text-sm font-bold text-orange-700 dark:text-orange-400">
                          Streak {existingPlayer.streak} hari!
                        </span>
                      </div>
                    )}

                    <button
                      onClick={handleContinue}
                      disabled={isLoading}
                      className="w-full py-4 rounded-2xl bg-gradient-to-r from-violet-500 to-pink-500 text-white font-extrabold text-lg shadow-glow btn-bounce hover:shadow-lg transition-all disabled:opacity-60"
                    >
                      {isLoading ? (
                        <span className="flex items-center justify-center gap-2">
                          <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                          </svg>
                          Memuat...
                        </span>
                      ) : (
                        '🎮 Lanjutkan Bermain!'
                      )}
                    </button>

                    <button
                      onClick={() => setExistingPlayer(null)}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors underline underline-offset-2"
                    >
                      Bukan kamu? Ganti pemain
                    </button>
                  </div>
                ) : (
                  /* New player form */
                  <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
                    <div className="text-center">
                      <h2 className="text-2xl font-extrabold text-foreground">Masuk & Bermain! 🎉</h2>
                      <p className="text-sm text-muted-foreground mt-1">Ketik namamu untuk memulai petualangan</p>
                    </div>

                    {/* Avatar picker */}
                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">
                        Pilih Avatar
                      </label>
                      <div className="text-center mb-2">
                        <button
                          type="button"
                          onClick={() => setShowAvatarPicker(!showAvatarPicker)}
                          className="text-5xl hover:scale-110 transition-transform btn-bounce"
                          aria-label="Pilih avatar"
                        >
                          {selectedAvatar}
                        </button>
                        <p className="text-xs text-muted-foreground mt-1">Klik untuk pilih avatar</p>
                      </div>
                      {showAvatarPicker && (
                        <div className="grid grid-cols-6 gap-2 bg-muted/50 rounded-2xl p-3 border border-border">
                          {AVATARS.map((av) => (
                            <button
                              key={`av-${av}`}
                              type="button"
                              onClick={() => { setSelectedAvatar(av); setShowAvatarPicker(false); }}
                              className={`text-2xl p-1 rounded-xl transition-all btn-bounce ${
                                selectedAvatar === av ? 'bg-primary/20 ring-2 ring-primary' : 'hover:bg-muted'
                              }`}
                            >
                              {av}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Name input */}
                    <div>
                      <label htmlFor="player-name" className="block text-sm font-semibold text-foreground mb-1.5">
                        Nama Pemain <span className="text-danger">*</span>
                      </label>
                      <input
                        id="player-name"
                        type="text"
                        placeholder="Contoh: Budi Santoso"
                        className={`w-full px-4 py-3 rounded-2xl border-2 bg-input text-foreground placeholder-muted-foreground font-medium text-base focus:outline-none focus:ring-2 focus:ring-primary transition-all ${
                          errors.name ? 'border-danger focus:ring-danger' : 'border-border focus:border-primary'
                        }`}
                        {...register('name', {
                          required: 'Nama harus diisi ya!',
                          minLength: { value: 2, message: 'Nama minimal 2 karakter' },
                          maxLength: { value: 20, message: 'Nama maksimal 20 karakter' },
                        })}
                      />
                      {errors.name && (
                        <p className="text-danger text-xs mt-1.5 font-medium flex items-center gap-1">
                          ⚠️ {errors.name.message}
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={isLoading}
                      className="w-full py-4 rounded-2xl bg-gradient-to-r from-violet-500 to-pink-500 text-white font-extrabold text-lg shadow-glow btn-bounce hover:shadow-lg transition-all disabled:opacity-60"
                    >
                      {isLoading ? (
                        <span className="flex items-center justify-center gap-2">
                          <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                          </svg>
                          Memuat...
                        </span>
                      ) : (
                        '🚀 Mulai Bermain!'
                      )}
                    </button>

                    <p className="text-center text-xs text-muted-foreground">
                      Datamu tersimpan otomatis di perangkat ini 🔒
                    </p>
                  </form>
                )}
              </div>
            </div>
          </main>

          {/* Footer */}
          <footer className="text-center py-4 text-xs text-muted-foreground">
            BrainBuzz Kids · Kuis Edukasi untuk Anak Kelas 6 SD 🎓
          </footer>
        </div>
      </div>
    </>
  );
}
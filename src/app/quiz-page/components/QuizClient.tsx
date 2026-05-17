'use client';
import React, { useEffect, useState, useCallback, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import NavBar from '@/components/NavBar';
import { ToastContainer, addToast } from '@/components/Toast';
import {
  getPlayer,
  savePlayer,
  updateLeaderboard,
  computeLives,
  checkBadges,
  addXP,
  XP_PER_CORRECT,
  type PlayerData,
} from '@/lib/localStorage';
import { categories, type Question, type Category } from '@/lib/quizData';
import QuizQuestion from './QuizQuestion';
import QuizResult from './QuizResult';
import CategorySelector from './CategorySelector';

export type QuizState = 'selecting' | 'playing' | 'result';

export interface SessionResult {
  score: number;
  correct: number;
  wrong: number;
  timeout: number;
  xpEarned: number;
  category: Category;
  newBadges: string[];
}

function shuffleArray<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function QuizClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [player, setPlayer] = useState<PlayerData | null>(null);
  const [quizState, setQuizState] = useState<QuizState>('selecting');
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [wrong, setWrong] = useState(0);
  const [timeout, setTimeout_] = useState(0);
  const [sessionResult, setSessionResult] = useState<SessionResult | null>(null);
  const [answerState, setAnswerState] = useState<'idle' | 'correct' | 'wrong' | 'timeout'>('idle');
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [timeLeft, setTimeLeft] = useState(15);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const answeredRef = useRef(false);

  useEffect(() => {
    const p = getPlayer();
    if (!p || !p.name) {
      router.push('/');
      return;
    }
    const refreshed = computeLives(p);
    setPlayer(refreshed);
    if (refreshed.theme === 'dark') document.documentElement.classList.add('dark');

    const catParam = searchParams.get('category');
    if (catParam) {
      const found = categories.find((c) => c.id === catParam);
      if (found) startQuiz(found, refreshed);
    }
  }, [router, searchParams]);

  const startQuiz = useCallback((cat: Category, currentPlayer?: PlayerData) => {
    const p = currentPlayer ?? player;
    if (!p) return;
    if (p.lives <= 0) {
      addToast({ type: 'error', title: 'Nyawa habis!', message: 'Tunggu isi ulang atau klaim daily reward 💖' });
      return;
    }
    const shuffled = shuffleArray(cat.questions).slice(0, 10);
    setSelectedCategory(cat);
    setQuestions(shuffled);
    setCurrentIndex(0);
    setScore(0);
    setCorrect(0);
    setWrong(0);
    setTimeout_(0);
    setSessionResult(null);
    setAnswerState('idle');
    setSelectedOption(null);
    setTimeLeft(15);
    setQuizState('playing');
  }, [player]);

  const stopTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const moveToNext = useCallback((nextIndex: number, updatedScore: number, updatedCorrect: number, updatedWrong: number, updatedTimeout: number) => {
    if (!selectedCategory || !player) return;

    if (nextIndex >= questions.length) {
      // Quiz finished
      const xpEarned = updatedCorrect * XP_PER_CORRECT;
      let updatedPlayer = { ...player };
      const prevBadges = new Set(updatedPlayer.badges);

      updatedPlayer = addXP(updatedPlayer, xpEarned);
      updatedPlayer.quizzesPlayed += 1;
      updatedPlayer.correctAnswers += updatedCorrect;
      updatedPlayer.wrongAnswers += updatedWrong;
      updatedPlayer.totalScore += updatedScore;
      if (updatedScore > updatedPlayer.highScore) updatedPlayer.highScore = updatedScore;

      const catScores = { ...updatedPlayer.categoryScores };
      const prevCatScore = catScores[selectedCategory.id] ?? 0;
      if (updatedScore > prevCatScore) catScores[selectedCategory.id] = updatedScore;
      updatedPlayer.categoryScores = catScores;

      const withBadges = checkBadges(updatedPlayer);
      const newBadges = withBadges.badges.filter((b) => !prevBadges.has(b));

      savePlayer(withBadges);
      updateLeaderboard(withBadges);
      setPlayer(withBadges);

      if (withBadges.level > player.level) {
        addToast({ type: 'levelup', title: `Level Up! Sekarang Level ${withBadges.level}! 🎉`, message: 'Luar biasa! Terus belajar!', duration: 4000 });
      }

      setSessionResult({
        score: updatedScore,
        correct: updatedCorrect,
        wrong: updatedWrong,
        timeout: updatedTimeout,
        xpEarned,
        category: selectedCategory,
        newBadges,
      });
      setQuizState('result');
    } else {
      setCurrentIndex(nextIndex);
      setAnswerState('idle');
      setSelectedOption(null);
      setTimeLeft(15);
      answeredRef.current = false;
    }
  }, [selectedCategory, player, questions.length]);

  const handleAnswer = useCallback((optionIndex: number) => {
    if (answeredRef.current || !player || !questions[currentIndex]) return;
    answeredRef.current = true;
    stopTimer();

    const q = questions[currentIndex];
    const isCorrect = optionIndex === q.correct;
    setSelectedOption(optionIndex);

    let newScore = score;
    let newCorrect = correct;
    let newWrong = wrong;

    if (isCorrect) {
      newScore += 10 + Math.max(0, timeLeft);
      newCorrect += 1;
      setAnswerState('correct');
      addToast({ type: 'xp', title: '+10 XP! Jawaban Benar! ✅', message: `Bonus waktu: +${Math.max(0, timeLeft)} poin`, emoji: '⚡' });
    } else {
      newWrong += 1;
      setAnswerState('wrong');
      let updatedPlayer = { ...player, lives: player.lives - 1 };
      savePlayer(updatedPlayer);
      setPlayer(updatedPlayer);
      addToast({ type: 'error', title: 'Jawaban Salah! ❌', message: `Jawaban benar: opsi ${q.correct + 1}`, emoji: '💔' });
      if (updatedPlayer.lives <= 0) {
        addToast({ type: 'error', title: 'Nyawa habis!', message: 'Kuis selesai lebih awal', duration: 4000 });
        setTimeout(() => {
          setScore(newScore);
          setCorrect(newCorrect);
          setWrong(newWrong);
          moveToNext(questions.length, newScore, newCorrect, newWrong, timeout);
        }, 1500);
        return;
      }
    }

    setScore(newScore);
    setCorrect(newCorrect);
    setWrong(newWrong);

    setTimeout(() => {
      moveToNext(currentIndex + 1, newScore, newCorrect, newWrong, timeout);
    }, 1200);
  }, [answeredRef, player, questions, currentIndex, score, correct, wrong, timeout, timeLeft, stopTimer, moveToNext]);

  const handleTimeout = useCallback(() => {
    if (answeredRef.current) return;
    answeredRef.current = true;
    stopTimer();
    setAnswerState('timeout');
    const newTimeout = timeout + 1;
    let newWrong = wrong + 1;
    setTimeout_(newTimeout);
    setWrong(newWrong);

    let updatedPlayer = { ...player!, lives: player!.lives - 1 };
    savePlayer(updatedPlayer);
    setPlayer(updatedPlayer);
    addToast({ type: 'warning', title: 'Waktu habis! ⏰', message: 'Nyawa berkurang 1', emoji: '⏱️' });

    setTimeout(() => {
      moveToNext(currentIndex + 1, score, correct, newWrong, newTimeout);
    }, 1200);
  }, [answeredRef, stopTimer, timeout, wrong, player, currentIndex, score, correct, moveToNext]);

  // Timer effect
  useEffect(() => {
    if (quizState !== 'playing' || answerState !== 'idle') return;
    answeredRef.current = false;
    setTimeLeft(15);

    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current!);
          handleTimeout();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => stopTimer();
  }, [quizState, currentIndex, answerState, handleTimeout, stopTimer]);

  if (!player) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-primary/20 animate-pulse" />
          <p className="text-muted-foreground font-medium">Memuat kuis...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <NavBar />
      <ToastContainer />

      <main className="max-w-screen-2xl mx-auto px-4 sm:px-6 xl:px-10 py-6">
        {quizState === 'selecting' && (
          <CategorySelector
            categories={categories}
            playerLives={player.lives}
            categoryScores={player.categoryScores}
            onSelect={(cat) => startQuiz(cat)}
          />
        )}

        {quizState === 'playing' && selectedCategory && questions[currentIndex] && (
          <QuizQuestion
            question={questions[currentIndex]}
            questionNumber={currentIndex + 1}
            totalQuestions={questions.length}
            category={selectedCategory}
            timeLeft={timeLeft}
            score={score}
            lives={player.lives}
            answerState={answerState}
            selectedOption={selectedOption}
            onAnswer={handleAnswer}
          />
        )}

        {quizState === 'result' && sessionResult && (
          <QuizResult
            result={sessionResult}
            player={player}
            onPlayAgain={() => startQuiz(sessionResult.category)}
            onBackToDashboard={() => router.push('/dashboard')}
            onSelectCategory={() => setQuizState('selecting')}
          />
        )}
      </main>
    </div>
  );
}
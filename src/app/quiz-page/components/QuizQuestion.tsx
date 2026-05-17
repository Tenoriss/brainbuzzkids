'use client';
import React from 'react';
import { type Question, type Category } from '@/lib/quizData';

interface QuizQuestionProps {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  category: Category;
  timeLeft: number;
  score: number;
  lives: number;
  answerState: 'idle' | 'correct' | 'wrong' | 'timeout';
  selectedOption: number | null;
  onAnswer: (optionIndex: number) => void;
}

const OPTION_LABELS = ['A', 'B', 'C', 'D'];

export default function QuizQuestion({
  question,
  questionNumber,
  totalQuestions,
  category,
  timeLeft,
  score,
  lives,
  answerState,
  selectedOption,
  onAnswer,
}: QuizQuestionProps) {
  const timerPercent = (timeLeft / 15) * 100;
  const timerColor = timeLeft > 10 ? 'from-emerald-400 to-emerald-500' : timeLeft > 5 ? 'from-amber-400 to-orange-500' : 'from-red-400 to-red-600';
  const timerBg = timeLeft <= 5 ? 'animate-pulse' : '';

  const getOptionStyle = (i: number) => {
    if (answerState === 'idle') {
      return 'bg-card border-2 border-border hover:border-primary hover:bg-primary/5 text-foreground cursor-pointer';
    }
    if (i=== question.correct) {
      return 'bg-emerald-500 border-2 border-emerald-600 text-white cursor-default';
    }
    if (i === selectedOption && i !== question.correct) {
      return 'bg-red-500 border-2 border-red-600 text-white cursor-default';
    }
    return 'bg-card border-2 border-border text-muted-foreground cursor-default opacity-60';
  };

  return (
    <div className="max-w-2xl mx-auto">
      {/* Header bar */}
      <div className="flex items-center justify-between mb-4">
        <div className={`flex items-center gap-2 px-4 py-2 rounded-2xl text-white text-sm font-extrabold bg-gradient-to-r ${category.bgGradient}`}>
          <span>{category.emoji}</span>
          <span>{category.name}</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="bg-card rounded-2xl px-3 py-1.5 border border-border shadow-sm">
            <span className="text-sm font-extrabold text-foreground tabular-nums">⭐ {score}</span>
          </div>
          <div className="flex items-center gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <span
                key={`quiz-heart-${i}`}
                className={`text-lg transition-all duration-300 ${i < lives ? 'opacity-100' : 'opacity-20 grayscale'}`}
              >
                ❤️
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Progress bar */}
      <div className="mb-4">
        <div className="flex justify-between text-xs text-muted-foreground font-semibold mb-1.5">
          <span>Soal {questionNumber} dari {totalQuestions}</span>
          <span>{Math.round((questionNumber / totalQuestions) * 100)}% selesai</span>
        </div>
        <div className="w-full h-2.5 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-violet-500 to-pink-500 rounded-full transition-all duration-500"
            style={{ width: `${(questionNumber / totalQuestions) * 100}%` }}
          />
        </div>
      </div>

      {/* Timer */}
      <div className={`mb-5 ${timerBg}`}>
        <div className="flex justify-between text-xs font-bold mb-1.5">
          <span className="text-muted-foreground">⏱️ Waktu tersisa</span>
          <span className={`tabular-nums ${timeLeft <= 5 ? 'text-danger' : timeLeft <= 10 ? 'text-warning' : 'text-success'}`}>
            {timeLeft} detik
          </span>
        </div>
        <div className="w-full h-4 bg-muted rounded-full overflow-hidden">
          <div
            className={`h-full bg-gradient-to-r ${timerColor} rounded-full timer-bar-transition`}
            style={{ width: `${timerPercent}%` }}
          />
        </div>
      </div>

      {/* Question card */}
      <div
        className={`bg-card rounded-3xl shadow-card p-6 border-2 mb-5 transition-all duration-300 ${
          answerState === 'correct' ?'border-emerald-400 bg-emerald-50 dark:bg-emerald-900/20 answer-correct'
            : answerState === 'wrong'|| answerState === 'timeout' ?'border-red-400 bg-red-50 dark:bg-red-900/20 answer-wrong' :'border-border'
        }`}
      >
        {answerState !== 'idle' && (
          <div className={`flex items-center gap-2 mb-3 text-sm font-extrabold ${
            answerState === 'correct' ? 'text-emerald-600' : 'text-danger'
          }`}>
            <span className="text-xl">
              {answerState === 'correct' ? '✅' : answerState === 'timeout' ? '⏰' : '❌'}
            </span>
            {answerState === 'correct' && 'Jawaban Benar! Luar biasa!'}
            {answerState === 'wrong' && 'Jawaban Salah. Coba lagi!'}
            {answerState === 'timeout' && 'Waktu Habis! Lebih cepat ya!'}
          </div>
        )}
        <p className="text-xl font-extrabold text-foreground leading-relaxed">
          {question.question}
        </p>
      </div>

      {/* Answer options */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {question.options.map((option, i) => (
          <button
            key={`opt-${question.id}-${i}`}
            onClick={() => onAnswer(i)}
            disabled={answerState !== 'idle'}
            className={`flex items-center gap-3 p-4 rounded-2xl transition-all duration-200 btn-bounce text-left ${getOptionStyle(i)}`}
          >
            <span className={`w-8 h-8 rounded-xl flex items-center justify-center text-sm font-extrabold flex-shrink-0 ${
              answerState === 'idle' ?'bg-muted text-muted-foreground'
                : i === question.correct
                ? 'bg-white/30 text-white'
                : i === selectedOption
                ? 'bg-white/30 text-white' :'bg-muted text-muted-foreground'
            }`}>
              {OPTION_LABELS[i]}
            </span>
            <span className="text-sm font-semibold leading-tight">{option}</span>
            {answerState !== 'idle' && i === question.correct && (
              <span className="ml-auto text-lg flex-shrink-0">✅</span>
            )}
            {answerState !== 'idle' && i === selectedOption && i !== question.correct && (
              <span className="ml-auto text-lg flex-shrink-0">❌</span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
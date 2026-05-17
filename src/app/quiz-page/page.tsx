import React, { Suspense } from 'react';
import QuizClient from './components/QuizClient';

export default function QuizPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-400 to-pink-400"><div className="text-white text-2xl font-bold animate-pulse">Loading...</div></div>}>
      <QuizClient />
    </Suspense>
  );
}
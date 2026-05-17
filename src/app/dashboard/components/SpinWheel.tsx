'use client';
import React, { useState } from 'react';

interface SpinWheelProps {
  onClose: () => void;
  onReward: (reward: string, xp: number) => void;
}

const PRIZES = [
  { label: '+20 XP', xp: 20, color: '#7C3AED', emoji: '⚡' },
  { label: '+50 XP', xp: 50, color: '#EC4899', emoji: '🌟' },
  { label: '+10 XP', xp: 10, color: '#10B981', emoji: '✨' },
  { label: '+100 XP', xp: 100, color: '#F59E0B', emoji: '🏆' },
  { label: '+30 XP', xp: 30, color: '#3B82F6', emoji: '💎' },
  { label: '+15 XP', xp: 15, color: '#06B6D4', emoji: '🎯' },
  { label: '+75 XP', xp: 75, color: '#8B5CF6', emoji: '🚀' },
  { label: '+5 XP', xp: 5, color: '#EF4444', emoji: '🎈' },
];

export default function SpinWheel({ onClose, onReward }: SpinWheelProps) {
  const [spinning, setSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [result, setResult] = useState<(typeof PRIZES)[0] | null>(null);

  const spin = () => {
    if (spinning || result) return;
    setSpinning(true);

    const segIndex = Math.floor(Math.random() * PRIZES.length);
    const segDeg = 360 / PRIZES.length;
    const targetDeg = 360 * 5 + (360 - segIndex * segDeg - segDeg / 2);
    const newRotation = rotation + targetDeg;
    setRotation(newRotation);

    setTimeout(() => {
      setSpinning(false);
      setResult(PRIZES[segIndex]);
    }, 4200);
  };

  const size = 280;
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 10;
  const segCount = PRIZES.length;
  const segAngle = (2 * Math.PI) / segCount;

  const segments = PRIZES.map((prize, i) => {
    const startAngle = i * segAngle - Math.PI / 2;
    const endAngle = startAngle + segAngle;
    const x1 = cx + r * Math.cos(startAngle);
    const y1 = cy + r * Math.sin(startAngle);
    const x2 = cx + r * Math.cos(endAngle);
    const y2 = cy + r * Math.sin(endAngle);
    const midAngle = startAngle + segAngle / 2;
    const textR = r * 0.65;
    const tx = cx + textR * Math.cos(midAngle);
    const ty = cy + textR * Math.sin(midAngle);
    return { prize, x1, y1, x2, y2, tx, ty, midAngle };
  });

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="bg-card rounded-3xl shadow-card p-6 border border-border w-full max-w-sm scale-in">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-extrabold text-foreground">🎰 Putar Roda Hadiah!</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-xl bg-muted flex items-center justify-center text-muted-foreground hover:bg-danger hover:text-white transition-all btn-bounce"
            aria-label="Tutup"
          >
            ✕
          </button>
        </div>

        <div className="flex flex-col items-center gap-4">
          {/* Wheel */}
          <div className="relative">
            {/* Pointer */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1 z-10 text-2xl">▼</div>

            <div
              className="spin-wheel-rotate"
              style={{ transform: `rotate(${rotation}deg)` }}
            >
              <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
                {segments.map((seg, i) => (
                  <g key={`seg-${i}`}>
                    <path
                      d={`M ${cx} ${cy} L ${seg.x1} ${seg.y1} A ${r} ${r} 0 0 1 ${seg.x2} ${seg.y2} Z`}
                      fill={seg.prize.color}
                      stroke="white"
                      strokeWidth="2"
                    />
                    <text
                      x={seg.tx}
                      y={seg.ty}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fontSize="11"
                      fontWeight="bold"
                      fill="white"
                      transform={`rotate(${(seg.midAngle * 180) / Math.PI + 90}, ${seg.tx}, ${seg.ty})`}
                    >
                      {seg.prize.label}
                    </text>
                  </g>
                ))}
                <circle cx={cx} cy={cy} r="18" fill="white" stroke="#7C3AED" strokeWidth="3" />
                <text x={cx} y={cy} textAnchor="middle" dominantBaseline="middle" fontSize="16">
                  🎯
                </text>
              </svg>
            </div>
          </div>

          {result ? (
            <div className="text-center scale-in">
              <p className="text-4xl mb-2">{result.emoji}</p>
              <p className="text-2xl font-extrabold text-gradient-primary">{result.label}</p>
              <p className="text-muted-foreground text-sm mb-4">Selamat! Kamu mendapat bonus XP!</p>
              <button
                onClick={() => onReward(result.label, result.xp)}
                className="w-full py-3 rounded-2xl bg-gradient-to-r from-violet-500 to-pink-500 text-white font-extrabold shadow-glow btn-bounce"
              >
                🎉 Ambil Hadiah!
              </button>
            </div>
          ) : (
            <button
              onClick={spin}
              disabled={spinning}
              className="w-full py-3 rounded-2xl bg-gradient-to-r from-amber-400 to-orange-500 text-white font-extrabold text-lg shadow-glow-amber btn-bounce hover:shadow-lg transition-all disabled:opacity-60"
            >
              {spinning ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                  </svg>
                  Berputar...
                </span>
              ) : '🎰 PUTAR!'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
'use client';
import React, { useEffect, useState, useCallback } from 'react';

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info' | 'warning' | 'xp' | 'badge' | 'levelup';
  title: string;
  message?: string;
  emoji?: string;
  duration?: number;
}

interface ToastProps {
  toast: ToastMessage;
  onRemove: (id: string) => void;
}

function SingleToast({ toast, onRemove }: ToastProps) {
  const [visible, setVisible] = useState(false);
  const [leaving, setLeaving] = useState(false);

  const remove = useCallback(() => {
    setLeaving(true);
    setTimeout(() => onRemove(toast.id), 300);
  }, [toast.id, onRemove]);

  useEffect(() => {
    const showTimer = setTimeout(() => setVisible(true), 10);
    const hideTimer = setTimeout(() => remove(), toast.duration ?? 3000);
    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };
  }, [toast.duration, remove]);

  const colorMap: Record<ToastMessage['type'], string> = {
    success: 'bg-emerald-500',
    error: 'bg-red-500',
    info: 'bg-blue-500',
    warning: 'bg-amber-500',
    xp: 'bg-violet-500',
    badge: 'bg-pink-500',
    levelup: 'bg-gradient-to-r from-violet-500 to-pink-500',
  };

  const emojiMap: Record<ToastMessage['type'], string> = {
    success: '✅',
    error: '❌',
    info: 'ℹ️',
    warning: '⚠️',
    xp: '⚡',
    badge: '🏅',
    levelup: '🎉',
  };

  return (
    <div
      className={`flex items-start gap-3 px-4 py-3 rounded-2xl shadow-lg text-white max-w-xs w-full cursor-pointer transition-all duration-300 ${colorMap[toast.type]} ${
        visible && !leaving ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
      }`}
      onClick={remove}
      role="alert"
      aria-live="polite"
    >
      <span className="text-xl flex-shrink-0">{toast.emoji ?? emojiMap[toast.type]}</span>
      <div className="flex-1 min-w-0">
        <p className="font-bold text-sm leading-tight">{toast.title}</p>
        {toast.message && <p className="text-xs opacity-90 mt-0.5 leading-tight">{toast.message}</p>}
      </div>
    </div>
  );
}

let globalToastHandler: ((t: ToastMessage) => void) | null = null;

export function addToast(toast: Omit<ToastMessage, 'id'>) {
  if (globalToastHandler) {
    globalToastHandler({ ...toast, id: `toast-${Date.now()}-${Math.floor(Math.random() * 1000)}` });
  }
}

export function ToastContainer() {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    globalToastHandler = (t) => setToasts((prev) => [...prev, t]);
    return () => { globalToastHandler = null; };
  }, []);

  const remove = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2 items-end pointer-events-none">
      {toasts.map((t) => (
        <div key={t.id} className="pointer-events-auto">
          <SingleToast toast={t} onRemove={remove} />
        </div>
      ))}
    </div>
  );
}
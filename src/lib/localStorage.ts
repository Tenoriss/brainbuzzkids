export interface PlayerData {
  name: string;
  avatar: string;
  level: number;
  xp: number;
  totalScore: number;
  highScore: number;
  quizzesPlayed: number;
  correctAnswers: number;
  wrongAnswers: number;
  lives: number;
  livesLastRefill: number;
  badges: string[];
  streak: number;
  lastPlayDate: string;
  dailyRewardClaimed: boolean;
  dailyRewardDate: string;
  categoryScores: Record<string, number>;
  spinUsed: boolean;
  spinDate: string;
  theme: 'light' | 'dark';
}

export interface LeaderboardEntry {
  name: string;
  avatar: string;
  score: number;
  level: number;
}

const PLAYER_KEY = 'brainbuzz_player';
const LEADERBOARD_KEY = 'brainbuzz_leaderboard';

export const defaultPlayer: PlayerData = {
  name: '',
  avatar: '🦁',
  level: 1,
  xp: 0,
  totalScore: 0,
  highScore: 0,
  quizzesPlayed: 0,
  correctAnswers: 0,
  wrongAnswers: 0,
  lives: 5,
  livesLastRefill: 0,
  badges: [],
  streak: 0,
  lastPlayDate: '',
  dailyRewardClaimed: false,
  dailyRewardDate: '',
  categoryScores: {},
  spinUsed: false,
  spinDate: '',
  theme: 'light',
};

export function getPlayer(): PlayerData | null {
  if (typeof window === 'undefined') return null;
  const raw = localStorage.getItem(PLAYER_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as PlayerData;
  } catch {
    return null;
  }
}

export function savePlayer(data: PlayerData): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(PLAYER_KEY, JSON.stringify(data));
}

export function clearPlayer(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(PLAYER_KEY);
}

export function getLeaderboard(): LeaderboardEntry[] {
  if (typeof window === 'undefined') return [];
  const raw = localStorage.getItem(LEADERBOARD_KEY);
  if (!raw) return getDefaultLeaderboard();
  try {
    return JSON.parse(raw) as LeaderboardEntry[];
  } catch {
    return getDefaultLeaderboard();
  }
}

export function saveLeaderboard(entries: LeaderboardEntry[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(entries));
}

export function updateLeaderboard(player: PlayerData): void {
  const board = getLeaderboard();
  const existing = board.findIndex((e) => e.name === player.name);
  if (existing >= 0) {
    if (player.highScore > board[existing].score) {
      board[existing].score = player.highScore;
      board[existing].level = player.level;
      board[existing].avatar = player.avatar;
    }
  } else {
    board.push({
      name: player.name,
      avatar: player.avatar,
      score: player.highScore,
      level: player.level,
    });
  }
  board.sort((a, b) => b.score - a.score);
  saveLeaderboard(board.slice(0, 10));
}

function getDefaultLeaderboard(): LeaderboardEntry[] {
  return [
    { name: 'Budi Santoso', avatar: '🐯', score: 850, level: 9 },
    { name: 'Siti Rahayu', avatar: '🦊', score: 720, level: 8 },
    { name: 'Andi Pratama', avatar: '🐸', score: 680, level: 7 },
    { name: 'Dewi Lestari', avatar: '🦋', score: 540, level: 6 },
    { name: 'Rizki Maulana', avatar: '🐧', score: 410, level: 5 },
  ];
}

export function computeLives(player: PlayerData): PlayerData {
  const MAX_LIVES = 5;
  const REFILL_INTERVAL_MS = 30 * 60 * 1000; // 30 minutes
  if (player.lives >= MAX_LIVES) return player;
  const now = Date.now();
  const elapsed = now - player.livesLastRefill;
  const refills = Math.floor(elapsed / REFILL_INTERVAL_MS);
  if (refills > 0) {
    const newLives = Math.min(MAX_LIVES, player.lives + refills);
    return {
      ...player,
      lives: newLives,
      livesLastRefill: now - (elapsed % REFILL_INTERVAL_MS),
    };
  }
  return player;
}

export function checkAndUpdateStreak(player: PlayerData): PlayerData {
  const today = new Date().toISOString().split('T')[0];
  const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
  if (player.lastPlayDate === today) return player;
  if (player.lastPlayDate === yesterday) {
    return { ...player, streak: player.streak + 1, lastPlayDate: today };
  }
  return { ...player, streak: 1, lastPlayDate: today };
}

export function checkBadges(player: PlayerData): PlayerData {
  const earned = new Set(player.badges);
  if (player.correctAnswers >= 1) earned.add('badge-first-correct');
  if (player.correctAnswers >= 50) earned.add('badge-anak-pintar');
  if (player.correctAnswers >= 100) earned.add('badge-raja-quiz');
  if (player.categoryScores['matematika'] && player.categoryScores['matematika'] >= 100) earned.add('badge-master-matematika');
  if (player.streak >= 7) earned.add('badge-streak-7');
  if (player.quizzesPlayed >= 10) earned.add('badge-rajin-belajar');
  // Cepat Tanggap: check if any session had fast answers — approximated by high score
  if (player.highScore >= 200) earned.add('badge-cepat-tanggap');
  return { ...player, badges: Array.from(earned) };
}

export const XP_PER_CORRECT = 10;
export const XP_PER_LEVEL = 100;

// Level berbasis tier XP (sesuai spesifikasi):
// 0-100 Pemula, 101-250 Pintar, 251-500 Jenius Muda, 501+ Master BrainBuzz.
export type XPTierName = 'Pemula' | 'Pintar' | 'Jenius Muda' | 'Master BrainBuzz';

export function getXPTier(xp: number): { tierName: XPTierName; level: number } {
  if (xp <= 100) return { tierName: 'Pemula', level: 1 };
  if (xp <= 250) return { tierName: 'Pintar', level: 2 };
  if (xp <= 500) return { tierName: 'Jenius Muda', level: 3 };
  return { tierName: 'Master BrainBuzz', level: 4 };
}

export function addXP(player: PlayerData, amount: number): PlayerData {
  const newXP = player.xp + amount;
  const { level } = getXPTier(newXP);
  return { ...player, xp: newXP, level };
}


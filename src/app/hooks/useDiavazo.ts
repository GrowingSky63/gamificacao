import { useState, useEffect } from 'react';

export interface ReadingSession {
  id: string;
  date: string;
  minutes: number;
  points: number;
}

export interface Reward {
  id: string;
  name: string;
  description: string;
  cost: number;
  claimed: boolean;
}

export interface LeitutinhaState {
  points: number;
  streak: number;
  sessions: ReadingSession[];
  lastReadDate: string | null;
  rewards: Reward[];
  booksRead: number;
}

const POINTS_PER_MINUTE = 10;

const initialRewards: Reward[] = [
  { id: '1', name: 'Marcador Virtual', description: 'Um marcador especial para sua coleção', cost: 50, claimed: false },
  { id: '2', name: 'Tema Colorido', description: 'Desbloqueie cores novas para o app', cost: 120, claimed: false },
  { id: '3', name: 'Avatar Especial', description: 'Avatar exclusivo de leitor dedicado', cost: 300, claimed: false },
  { id: '4', name: 'Certificado de Leitura', description: 'Certificado digital personalizado', cost: 200, claimed: false },
];

export function useDiavazo() {
  const [state, setState] = useState<LeitutinhaState>(() => {
    const saved = localStorage.getItem('diavazo-data');
    if (saved) {
      return JSON.parse(saved);
    }
    return {
      points: 0,
      streak: 0,
      sessions: [],
      lastReadDate: null,
      rewards: initialRewards,
      booksRead: 0,
    };
  });

  useEffect(() => {
    localStorage.setItem('diavazo-data', JSON.stringify(state));
  }, [state]);

  const addReadingSession = (minutes: number) => {
    const today = new Date().toISOString().split('T')[0];
    const points = minutes * POINTS_PER_MINUTE;

    setState((prev) => {
      const newStreak = calculateStreak(prev.lastReadDate, today, prev.streak);
      const newSession: ReadingSession = {
        id: Date.now().toString(),
        date: today,
        minutes,
        points,
      };

      return {
        ...prev,
        points: prev.points + points,
        streak: newStreak,
        sessions: [newSession, ...prev.sessions],
        lastReadDate: today,
      };
    });

    return points;
  };

  const claimReward = (rewardId: string) => {
    setState((prev) => {
      const reward = prev.rewards.find((r) => r.id === rewardId);
      if (!reward || reward.claimed || prev.points < reward.cost) {
        return prev;
      }

      return {
        ...prev,
        points: prev.points - reward.cost,
        rewards: prev.rewards.map((r) =>
          r.id === rewardId ? { ...r, claimed: true } : r
        ),
      };
    });
  };

  const incrementBooksRead = () => {
    setState((prev) => ({
      ...prev,
      booksRead: prev.booksRead + 1,
    }));
  };

  return {
    ...state,
    addReadingSession,
    claimReward,
    incrementBooksRead,
  };
}

function calculateStreak(lastReadDate: string | null, today: string, currentStreak: number): number {
  if (!lastReadDate) {
    return 1;
  }

  const last = new Date(lastReadDate);
  const current = new Date(today);
  const diffTime = current.getTime() - last.getTime();
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays === 0) {
    return currentStreak;
  } else if (diffDays === 1) {
    return currentStreak + 1;
  } else {
    return 1;
  }
}

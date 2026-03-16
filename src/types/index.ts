export interface Settings {
  pomodoroDuration: number;
  shortBreakDuration: number;
  longBreakDuration: number;
  autoStartBreaks: boolean;
  soundTheme: string;
  theme: string;
  volume: number;
}

export interface Task {
  id: string;
  title: string;
  category: string;
  estimatedPomodoros: number;
  completedPomodoros: number;
  completed: boolean;
  createdAt: string;
}

export interface Session {
  id: string;
  type: 'pomodoro' | 'shortBreak' | 'longBreak';
  duration: number;
  startTime: string;
  taskId?: string;
}

export interface Stats {
  totalFocusTime: number;
  totalSessions: number;
  completedTasks: number;
  currentStreak: number;
  lastActiveDate: string | null;
  dailyStats: DailyStat[];
  taskDistribution: Record<string, number>;
  totalTasks: number;
}

export interface DailyStat {
  date: string;
  day: string;
  focusMinutes: number;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  unlocked: boolean;
  unlockedAt?: string;
  icon: string;
}

export type TimerMode = 'pomodoro' | 'shortBreak' | 'longBreak';

export interface TimerState {
  mode: TimerMode;
  timeLeft: number;
  isRunning: boolean;
  totalTime: number;
}

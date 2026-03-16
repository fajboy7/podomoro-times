import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { Settings, Task, Stats, Achievement, TimerMode } from '@/types';

interface AppContextType {
  settings: Settings;
  tasks: Task[];
  stats: Stats | null;
  achievements: Achievement[];
  currentTask: Task | null;
  setCurrentTask: (task: Task | null) => void;
  fetchSettings: () => Promise<void>;
  updateSettings: (settings: Partial<Settings>) => Promise<void>;
  fetchTasks: () => Promise<void>;
  addTask: (task: { title: string; category: string; estimatedPomodoros: number }) => Promise<void>;
  updateTask: (id: string, updates: Partial<Task>) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
  fetchStats: () => Promise<void>;
  recordSession: (session: { type: TimerMode; duration: number; taskId?: string }) => Promise<void>;
  resetStats: () => Promise<void>;
  fetchAchievements: () => Promise<void>;
  unlockAchievement: (id: string) => Promise<void>;
}

const defaultSettings: Settings = {
  pomodoroDuration: 25,
  shortBreakDuration: 5,
  longBreakDuration: 15,
  autoStartBreaks: true,
  soundTheme: 'digital',
  theme: 'dark',
  volume: 50
};

const AppContext = createContext<AppContextType | undefined>(undefined);

const API_URL = 'http://localhost:3001/api';

export function AppProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<Settings>(defaultSettings);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [currentTask, setCurrentTask] = useState<Task | null>(null);

  const fetchSettings = async () => {
    try {
      const response = await fetch(`${API_URL}/settings`);
      if (response.ok) {
        const data = await response.json();
        setSettings(data);
      }
    } catch (error) {
      console.error('Failed to fetch settings:', error);
    }
  };

  const updateSettings = async (newSettings: Partial<Settings>) => {
    try {
      const response = await fetch(`${API_URL}/settings`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newSettings)
      });
      if (response.ok) {
        const data = await response.json();
        setSettings(data);
      }
    } catch (error) {
      console.error('Failed to update settings:', error);
    }
  };

  const fetchTasks = async () => {
    try {
      const response = await fetch(`${API_URL}/tasks`);
      if (response.ok) {
        const data = await response.json();
        setTasks(data);
      }
    } catch (error) {
      console.error('Failed to fetch tasks:', error);
    }
  };

  const addTask = async (task: { title: string; category: string; estimatedPomodoros: number }) => {
    try {
      const response = await fetch(`${API_URL}/tasks`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(task)
      });
      if (response.ok) {
        await fetchTasks();
      }
    } catch (error) {
      console.error('Failed to add task:', error);
    }
  };

  const updateTask = async (id: string, updates: Partial<Task>) => {
    try {
      const response = await fetch(`${API_URL}/tasks/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
      });
      if (response.ok) {
        await fetchTasks();
      }
    } catch (error) {
      console.error('Failed to update task:', error);
    }
  };

  const deleteTask = async (id: string) => {
    try {
      const response = await fetch(`${API_URL}/tasks/${id}`, {
        method: 'DELETE'
      });
      if (response.ok) {
        await fetchTasks();
        if (currentTask?.id === id) {
          setCurrentTask(null);
        }
      }
    } catch (error) {
      console.error('Failed to delete task:', error);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await fetch(`${API_URL}/stats`);
      if (response.ok) {
        const data = await response.json();
        setStats(data);
      }
    } catch (error) {
      console.error('Failed to fetch stats:', error);
    }
  };

  const recordSession = async (session: { type: TimerMode; duration: number; taskId?: string }) => {
    try {
      const response = await fetch(`${API_URL}/sessions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(session)
      });
      if (response.ok) {
        await fetchStats();
        if (session.taskId && session.type === 'pomodoro') {
          const task = tasks.find(t => t.id === session.taskId);
          if (task) {
            await updateTask(task.id, {
              completedPomodoros: task.completedPomodoros + 1
            });
          }
        }
      }
    } catch (error) {
      console.error('Failed to record session:', error);
    }
  };

  const resetStats = async () => {
    try {
      const response = await fetch(`${API_URL}/stats/reset`, {
        method: 'DELETE'
      });
      if (response.ok) {
        await fetchStats();
        await fetchAchievements();
      }
    } catch (error) {
      console.error('Failed to reset stats:', error);
    }
  };

  const fetchAchievements = async () => {
    try {
      const response = await fetch(`${API_URL}/achievements`);
      if (response.ok) {
        const data = await response.json();
        setAchievements(data);
      }
    } catch (error) {
      console.error('Failed to fetch achievements:', error);
    }
  };

  const unlockAchievement = async (id: string) => {
    try {
      const response = await fetch(`${API_URL}/achievements/${id}/unlock`, {
        method: 'POST'
      });
      if (response.ok) {
        await fetchAchievements();
      }
    } catch (error) {
      console.error('Failed to unlock achievement:', error);
    }
  };

  useEffect(() => {
    fetchSettings();
    fetchTasks();
    fetchStats();
    fetchAchievements();
  }, []);

  return (
    <AppContext.Provider
      value={{
        settings,
        tasks,
        stats,
        achievements,
        currentTask,
        setCurrentTask,
        fetchSettings,
        updateSettings,
        fetchTasks,
        addTask,
        updateTask,
        deleteTask,
        fetchStats,
        recordSession,
        resetStats,
        fetchAchievements,
        unlockAchievement
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}

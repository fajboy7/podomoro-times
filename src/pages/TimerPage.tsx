import { useState, useCallback } from 'react';
import { useApp } from '@/context/AppContext';
import { useTimer } from '@/hooks/useTimer';
import type { TimerMode } from '@/types';

const soundOptions = [
  { id: 'rain', icon: '🌧️', label: 'Rain' },
  { id: 'cafe', icon: '☕', label: 'Cafe' },
  { id: 'noise', icon: '💨', label: 'Noise' }
];

export function TimerPage() {
  const { settings, currentTask, tasks, setCurrentTask, recordSession } = useApp();
  const [activeSound, setActiveSound] = useState<string | null>('cafe');
  const [volume, setVolume] = useState(50);

  const handleSessionComplete = useCallback((mode: TimerMode, duration: number) => {
    if (mode === 'pomodoro') {
      recordSession({
        type: mode,
        duration,
        taskId: currentTask?.id
      });
    }
  }, [recordSession, currentTask]);

  const {
    mode,
    isRunning,
    formattedTime,
    progress,
    start,
    pause,
    reset,
    skip,
    switchMode
  } = useTimer({
    pomodoroDuration: settings.pomodoroDuration,
    shortBreakDuration: settings.shortBreakDuration,
    longBreakDuration: settings.longBreakDuration,
    onComplete: handleSessionComplete
  });

  const handleModeSwitch = (newMode: TimerMode) => {
    switchMode(newMode);
  };

  const handleMainAction = () => {
    if (isRunning) {
      pause();
    } else {
      start();
    }
  };

  const incompleteTasks = tasks.filter(t => !t.completed);

  return (
    <div className="flex flex-col min-h-[calc(100vh-80px)]">
      {/* Main Timer Section */}
      <main className="flex-grow flex flex-col items-center justify-center px-4 py-12">
        <div className="w-full max-w-2xl text-center">
          {/* Timer Mode Selection */}
          <div className="flex justify-center gap-4 mb-12">
            <button
              onClick={() => handleModeSwitch('pomodoro')}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                mode === 'pomodoro'
                  ? 'bg-white/10 text-white'
                  : 'text-gray-500 hover:text-gray-300'
              }`}
            >
              Pomodoro
            </button>
            <button
              onClick={() => handleModeSwitch('shortBreak')}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                mode === 'shortBreak'
                  ? 'bg-white/10 text-white'
                  : 'text-gray-500 hover:text-gray-300'
              }`}
            >
              Short Break
            </button>
            <button
              onClick={() => handleModeSwitch('longBreak')}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                mode === 'longBreak'
                  ? 'bg-white/10 text-white'
                  : 'text-gray-500 hover:text-gray-300'
              }`}
            >
              Long Break
            </button>
          </div>

          {/* Progress Bar */}
          <div className="w-full h-1 bg-white/10 rounded-full mb-8 overflow-hidden">
            <div
              className="h-full bg-[#d41111] transition-all duration-1000"
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* Main Digital Display */}
          <div className="mb-12">
            <h1 className="text-[100px] md:text-[160px] font-extrabold tracking-tighter leading-none select-none text-white">
              {formattedTime}
            </h1>
            <p className="text-gray-500 mt-4 tracking-widest uppercase text-sm font-medium">
              {mode === 'pomodoro' ? 'Focus Time' : mode === 'shortBreak' ? 'Short Break' : 'Long Break'}
            </p>
          </div>

          {/* Main Controls */}
          <div className="flex items-center justify-center gap-6">
            <button
              onClick={reset}
              className="timer-btn p-4 rounded-lg bg-white/5 hover:bg-white/10 text-gray-300 transition-all active:scale-95"
              title="Reset"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            </button>
            <button
              onClick={handleMainAction}
              className={`timer-btn px-12 py-5 font-bold text-xl rounded-lg shadow-lg transition-all active:scale-95 ${
                isRunning
                  ? 'bg-white/10 text-gray-300'
                  : 'bg-[#d41111] text-white shadow-[#d41111]/20 hover:brightness-110'
              }`}
            >
              {isRunning ? 'PAUSE' : 'START'}
            </button>
            <button
              onClick={skip}
              className="timer-btn p-4 rounded-lg bg-white/5 hover:bg-white/10 text-gray-300 transition-all active:scale-95"
              title="Skip Session"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </main>

      {/* Bottom Dashboard */}
      <section className="w-full max-w-4xl mx-auto px-6 pb-12 grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Task Preview */}
        <div className="bg-[#171717] p-6 rounded-lg border border-white/5">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-gray-400">Current Task</h3>
            <button className="text-xs text-[#d41111] hover:underline">View All</button>
          </div>
          
          {currentTask ? (
            <div className="flex items-center gap-4 group cursor-pointer">
              <div 
                className="w-6 h-6 border-2 border-gray-600 rounded-full group-hover:border-[#d41111]"
                onClick={() => setCurrentTask(null)}
              />
              <span className="text-lg font-medium text-gray-200">{currentTask.title}</span>
            </div>
          ) : incompleteTasks.length > 0 ? (
            <div className="space-y-2">
              <p className="text-sm text-gray-500 mb-2">Select a task to focus on:</p>
              {incompleteTasks.slice(0, 3).map(task => (
                <div
                  key={task.id}
                  onClick={() => setCurrentTask(task)}
                  className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 cursor-pointer transition-colors"
                >
                  <div className="w-5 h-5 border-2 border-gray-600 rounded-full" />
                  <span className="text-sm text-gray-300 truncate">{task.title}</span>
                  <span className="text-xs bg-white/5 px-2 py-0.5 rounded text-gray-400 ml-auto">
                    {task.completedPomodoros}/{task.estimatedPomodoros}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-4">
              <p className="text-gray-500 text-sm">No tasks yet. Add one in the Tasks page.</p>
            </div>
          )}
          
          {currentTask && (
            <div className="mt-4 flex gap-2">
              <span className="text-xs bg-white/5 px-2 py-1 rounded-sm text-gray-400">
                #{String(currentTask.completedPomodoros + 1).padStart(2, '0')} Session
              </span>
              <span className="text-xs bg-white/5 px-2 py-1 rounded-sm text-gray-400">
                {currentTask.category}
              </span>
            </div>
          )}
        </div>

        {/* Ambient Sound Controls */}
        <div className="bg-[#171717] p-6 rounded-lg border border-white/5">
          <h3 className="text-sm font-bold uppercase tracking-wider text-gray-400 mb-4">Focus Sounds</h3>
          <div className="grid grid-cols-3 gap-3">
            {soundOptions.map(sound => (
              <button
                key={sound.id}
                onClick={() => setActiveSound(activeSound === sound.id ? null : sound.id)}
                className={`sound-btn flex flex-col items-center gap-2 p-3 rounded-lg transition-all ${
                  activeSound === sound.id
                    ? 'bg-[#d41111] text-white'
                    : 'bg-white/5 hover:bg-white/10 text-gray-300'
                }`}
              >
                <span className="text-xl">{sound.icon}</span>
                <span className="text-xs font-medium">{sound.label}</span>
              </button>
            ))}
          </div>
          <div className="mt-4 flex items-center gap-3">
            <svg className="h-4 w-4 text-gray-500" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.707.707L4.586 13H2a1 1 0 01-1-1V8a1 1 0 011-1h2.586l3.707-3.707a1 1 0 011.09-.217zM14.657 2.929a1 1 0 011.414 0A9.972 9.972 0 0119 10a9.972 9.972 0 01-2.929 7.071 1 1 0 01-1.414-1.414A7.971 7.971 0 0017 10c0-2.21-.894-4.208-2.343-5.657a1 1 0 010-1.414zm-2.829 2.828a1 1 0 011.415 0A5.983 5.983 0 0115 10a5.984 5.984 0 01-1.757 4.243 1 1 0 01-1.415-1.415A3.984 3.984 0 0013 10a3.983 3.983 0 00-1.172-2.828 1 1 0 010-1.415z" clipRule="evenodd" />
            </svg>
            <input
              type="range"
              min="0"
              max="100"
              value={volume}
              onChange={(e) => setVolume(Number(e.target.value))}
              className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-[#d41111]"
            />
            <span className="text-xs text-gray-500 w-8">{volume}%</span>
          </div>
        </div>
      </section>
    </div>
  );
}

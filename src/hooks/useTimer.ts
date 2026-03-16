import { useState, useEffect, useCallback, useRef } from 'react';
import type { TimerMode, TimerState } from '@/types';

interface UseTimerProps {
  pomodoroDuration: number;
  shortBreakDuration: number;
  longBreakDuration: number;
  onComplete?: (mode: TimerMode, duration: number) => void;
}

export function useTimer({
  pomodoroDuration,
  shortBreakDuration,
  longBreakDuration,
  onComplete
}: UseTimerProps) {
  const [state, setState] = useState<TimerState>({
    mode: 'pomodoro',
    timeLeft: pomodoroDuration * 60,
    isRunning: false,
    totalTime: pomodoroDuration * 60
  });

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const getDuration = useCallback((mode: TimerMode) => {
    switch (mode) {
      case 'pomodoro':
        return pomodoroDuration * 60;
      case 'shortBreak':
        return shortBreakDuration * 60;
      case 'longBreak':
        return longBreakDuration * 60;
      default:
        return pomodoroDuration * 60;
    }
  }, [pomodoroDuration, shortBreakDuration, longBreakDuration]);

  const switchMode = useCallback((mode: TimerMode) => {
    const duration = getDuration(mode);
    setState({
      mode,
      timeLeft: duration,
      isRunning: false,
      totalTime: duration
    });
  }, [getDuration]);

  const start = useCallback(() => {
    setState(prev => ({ ...prev, isRunning: true }));
  }, []);

  const pause = useCallback(() => {
    setState(prev => ({ ...prev, isRunning: false }));
  }, []);

  const reset = useCallback(() => {
    const duration = getDuration(state.mode);
    setState(prev => ({
      ...prev,
      timeLeft: duration,
      isRunning: false
    }));
  }, [state.mode, getDuration]);

  const skip = useCallback(() => {
    const completedDuration = state.totalTime - state.timeLeft;
    if (onComplete && completedDuration > 0) {
      onComplete(state.mode, Math.floor(completedDuration / 60));
    }
    
    // Switch to next mode
    let nextMode: TimerMode = 'pomodoro';
    if (state.mode === 'pomodoro') {
      nextMode = 'shortBreak';
    } else if (state.mode === 'shortBreak') {
      nextMode = 'pomodoro';
    } else {
      nextMode = 'pomodoro';
    }
    switchMode(nextMode);
  }, [state, onComplete, switchMode]);

  const playNotificationSound = useCallback(() => {
    // Create a simple beep sound
    const audioContext = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = 800;
    oscillator.type = 'sine';
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.5);
  }, []);

  useEffect(() => {
    if (state.isRunning) {
      intervalRef.current = setInterval(() => {
        setState(prev => {
          if (prev.timeLeft <= 1) {
            // Timer complete
            if (onComplete) {
              onComplete(prev.mode, Math.floor(prev.totalTime / 60));
            }
            playNotificationSound();
            
            // Auto-switch mode
            let nextMode: TimerMode = 'pomodoro';
            if (prev.mode === 'pomodoro') {
              nextMode = 'shortBreak';
            } else if (prev.mode === 'shortBreak') {
              nextMode = 'pomodoro';
            } else {
              nextMode = 'pomodoro';
            }
            
            const duration = getDuration(nextMode);
            return {
              mode: nextMode,
              timeLeft: duration,
              isRunning: false,
              totalTime: duration
            };
          }
          return { ...prev, timeLeft: prev.timeLeft - 1 };
        });
      }, 1000);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [state.isRunning, onComplete, getDuration, playNotificationSound]);

  // Update timer when settings change
  useEffect(() => {
    if (!state.isRunning) {
      const duration = getDuration(state.mode);
      setState(prev => ({
        ...prev,
        timeLeft: duration,
        totalTime: duration
      }));
    }
  }, [pomodoroDuration, shortBreakDuration, longBreakDuration]);

  const formatTime = useCallback((seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }, []);

  const progress = state.totalTime > 0 
    ? ((state.totalTime - state.timeLeft) / state.totalTime) * 100 
    : 0;

  return {
    ...state,
    formattedTime: formatTime(state.timeLeft),
    progress,
    start,
    pause,
    reset,
    skip,
    switchMode
  };
}

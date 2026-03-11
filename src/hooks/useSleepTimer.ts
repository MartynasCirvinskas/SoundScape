import { useState, useEffect, useRef, useCallback } from 'react';
import { SleepTimerState } from '../types/sound';

const TICK_MS = 1000;

export function useSleepTimer(onExpire: (fadeDurationMs: number) => void) {
  const [timer, setTimer] = useState<SleepTimerState>({
    enabled: false,
    remainingMs: 0,
    totalMs: 0,
  });
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const FADE_DURATION_MS = 30_000; // 30s fade-out

  const clear = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const start = useCallback((minutes: number) => {
    clear();
    const totalMs = minutes * 60 * 1000;
    setTimer({ enabled: true, remainingMs: totalMs, totalMs });

    intervalRef.current = setInterval(() => {
      setTimer((prev) => {
        if (!prev.enabled) return prev;
        const next = prev.remainingMs - TICK_MS;
        if (next <= FADE_DURATION_MS && next > FADE_DURATION_MS - TICK_MS) {
          // Begin fade
          onExpire(FADE_DURATION_MS);
        }
        if (next <= 0) {
          return { enabled: false, remainingMs: 0, totalMs: 0 };
        }
        return { ...prev, remainingMs: next };
      });
    }, TICK_MS);
  }, [clear, onExpire]);

  const cancel = useCallback(() => {
    clear();
    setTimer({ enabled: false, remainingMs: 0, totalMs: 0 });
  }, [clear]);

  useEffect(() => {
    if (timer.remainingMs <= 0 && timer.enabled) {
      cancel();
    }
  }, [timer.remainingMs, timer.enabled, cancel]);

  useEffect(() => () => clear(), [clear]);

  const formatRemaining = () => {
    const m = Math.floor(timer.remainingMs / 60000);
    const s = Math.floor((timer.remainingMs % 60000) / 1000);
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  return { timer, start, cancel, formatRemaining };
}

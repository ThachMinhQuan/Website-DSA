import { useCallback, useEffect, useRef, useState } from 'react';

export const SPEEDS = [0.25, 0.5, 1, 1.5, 2, 3, 4];
const BASE_DELAY = 900; // ms mỗi bước ở tốc độ 1x

export interface Player {
  index: number;
  playing: boolean;
  speed: number;
  setSpeed(s: number): void;
  go(k: number): void;
  next(): void;
  prev(): void;
  first(): void;
  last(): void;
  toggle(): void;
  restart(): void;
  pause(): void;
}

/**
 * Trình phát chỉ biết tổng số bước. guard(k) được gọi trước khi tiến từ k-1 sang k;
 * trả về false để dừng lại (dùng cho chế độ đoán trước).
 */
export function usePlayer(total: number, initial = 0, guard?: (k: number) => boolean): Player {
  const [index, setIndex] = useState(() => Math.max(0, Math.min(initial, total - 1)));
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const guardRef = useRef(guard);
  guardRef.current = guard;

  useEffect(() => {
    setIndex((i) => Math.max(0, Math.min(i, total - 1)));
  }, [total]);

  const go = useCallback(
    (k: number) => {
      const t = Math.max(0, Math.min(k, total - 1));
      setIndex(t);
    },
    [total],
  );

  const indexRef = useRef(index);
  indexRef.current = index;

  const next = useCallback(() => {
    const i = indexRef.current;
    if (i >= total - 1) return;
    if (guardRef.current && !guardRef.current(i + 1)) {
      setPlaying(false);
      return;
    }
    setIndex(i + 1);
  }, [total]);

  useEffect(() => {
    if (!playing) return;
    if (index >= total - 1) {
      setPlaying(false);
      return;
    }
    const t = window.setTimeout(next, BASE_DELAY / speed);
    return () => window.clearTimeout(t);
  }, [playing, index, speed, total, next]);

  return {
    index,
    playing,
    speed,
    setSpeed,
    go,
    next,
    prev: () => setIndex((i) => Math.max(0, i - 1)),
    first: () => {
      setPlaying(false);
      setIndex(0);
    },
    last: () => {
      setPlaying(false);
      setIndex(total - 1);
    },
    toggle: () => {
      if (!playing && index >= total - 1) setIndex(0);
      setPlaying((p) => !p);
    },
    restart: () => {
      setIndex(0);
      setPlaying(true);
    },
    pause: () => setPlaying(false),
  };
}

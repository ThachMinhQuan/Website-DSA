import { useEffect, useState } from 'react';
import { LESSONS } from './registry';
import type { LessonDef } from './types';

const cache = new Map<string, LessonDef>();

/** Tải bài theo mã; trả về null khi đang tải, undefined khi chưa có bài. */
export function useLesson(code: string): LessonDef | null | undefined {
  const entry = LESSONS[code];
  const [def, setDef] = useState<LessonDef | null | undefined>(() => (entry ? cache.get(code) ?? null : undefined));
  useEffect(() => {
    if (!entry) {
      setDef(undefined);
      return;
    }
    const hit = cache.get(code);
    if (hit) {
      setDef(hit);
      return;
    }
    setDef(null);
    let alive = true;
    entry.load().then((m) => {
      cache.set(code, m.default);
      if (alive) setDef(m.default);
    });
    return () => {
      alive = false;
    };
  }, [code, entry]);
  return def;
}

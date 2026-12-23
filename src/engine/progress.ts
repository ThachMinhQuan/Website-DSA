import { useSyncExternalStore } from 'react';
import { getItem, setItem } from './storage';

export interface Progress {
  version: 1;
  learned: Record<string, string>; // mã bài -> ngày đánh dấu (ISO)
  quiz: Record<string, { score: number; total: number; at: string }>;
}

const KEY = 'ctq-progress';
const empty = (): Progress => ({ version: 1, learned: {}, quiz: {} });

function load(): Progress {
  const raw = getItem(KEY);
  if (!raw) return empty();
  try {
    return normalize(JSON.parse(raw));
  } catch {
    return empty();
  }
}

export function normalize(x: unknown): Progress {
  const p = empty();
  if (!x || typeof x !== 'object') return p;
  const o = x as Record<string, unknown>;
  if (o.learned && typeof o.learned === 'object') {
    for (const [k, v] of Object.entries(o.learned as Record<string, unknown>)) {
      if (typeof v === 'string') p.learned[k.toUpperCase()] = v;
    }
  }
  if (o.quiz && typeof o.quiz === 'object') {
    for (const [k, v] of Object.entries(o.quiz as Record<string, unknown>)) {
      const q = v as Record<string, unknown>;
      if (q && typeof q.score === 'number' && typeof q.total === 'number') {
        p.quiz[k.toUpperCase()] = { score: q.score, total: q.total, at: typeof q.at === 'string' ? q.at : '' };
      }
    }
  }
  return p;
}

let current: Progress | null = null;
const listeners = new Set<() => void>();

function get(): Progress {
  if (!current) current = load();
  return current;
}

function save(p: Progress) {
  current = p;
  setItem(KEY, JSON.stringify(p));
  listeners.forEach((l) => l());
}

export function useProgress(): Progress {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    get,
    get,
  );
}

export function setLearned(code: string, learned: boolean) {
  const p = structuredClone(get());
  if (learned) p.learned[code] = new Date().toISOString();
  else delete p.learned[code];
  save(p);
}

export function saveQuiz(code: string, score: number, total: number) {
  const p = structuredClone(get());
  const prev = p.quiz[code];
  if (!prev || score >= prev.score) p.quiz[code] = { score, total, at: new Date().toISOString() };
  save(p);
}

export function replaceProgress(p: Progress) {
  save(normalize(p));
}

export function exportProgress(): string {
  return JSON.stringify(get(), null, 2);
}

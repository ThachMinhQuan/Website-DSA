import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'D9',
  slug: 'd9-tham-lam-hoan-tac',
  title: 'Tham lam có hoàn tác',
  level: 3,
  time: 'O(n \\log n)',
  space: 'O(n)',
  prereq: ['D5'],
  problemFile: 'COPHIEU',
  examples: [
    { input: '9\n10 5 4 7 9 12 6 2 10\n', output: '20\n' },
    { input: '4\n1 5 10 10\n', output: '14\n' },
  ],
  maxTest: 'n = 2·10^5',
};

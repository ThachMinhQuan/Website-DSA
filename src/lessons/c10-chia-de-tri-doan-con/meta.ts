import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'C10',
  slug: 'c10-chia-de-tri-doan-con',
  title: 'Chia để trị: đoạn con có tổng lớn nhất',
  level: 2,
  time: 'O(n \\log n)',
  space: 'O(\\log n)',
  prereq: ['C1', 'B9'],
  problemFile: 'DOANCON',
  examples: [
    { input: '8\n3 -5 4 -1 2 -6 5 1\n', output: '6\n' },
    { input: '4\n-3 -1 -4 -2\n', output: '-1\n' },
  ],
  maxTest: 'n = 2·10^5, |a_i| ≤ 10^9',
};

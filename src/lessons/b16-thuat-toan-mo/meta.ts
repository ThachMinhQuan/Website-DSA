import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'B16',
  slug: 'b16-thuat-toan-mo',
  title: 'Thuật toán Mo',
  level: 3,
  time: 'O((n + q)\\sqrt{n})',
  space: 'O(n + V)',
  prereq: ['B15', 'B11'],
  problemFile: 'MO',
  examples: [
    { input: '8 4\n1 2 1 3 2 2 4 1\n1 4\n3 6\n2 8\n5 5\n', output: '3\n3\n4\n1\n' },
    { input: '5 3\n7 7 7 7 7\n1 5\n2 3\n4 4\n', output: '1\n1\n1\n' },
  ],
  maxTest: 'n = q = 30 000, giá trị tới 10^6',
};

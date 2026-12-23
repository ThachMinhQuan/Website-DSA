import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'E24',
  slug: 'e24-chia-de-tri-qhd',
  title: 'Tối ưu chia để trị',
  level: 3,
  time: 'O(k \\cdot n \\log n)',
  space: 'O(n)',
  prereq: ['E10', 'C10'],
  problemFile: 'CHIACA',
  examples: [
    { input: '6 3\n4 1 3 2 5 1\n', output: '32\n' },
    { input: '3 3\n7 0 2\n', output: '9\n' },
  ],
  maxTest: 'n = 10^4, k = 20',
};

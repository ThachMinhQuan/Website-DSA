import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'E26',
  slug: 'e26-tong-tap-con',
  title: 'Tổng trên tập con (SOS)',
  level: 4,
  time: 'O(B \\cdot 2^B + n)',
  space: 'O(2^B)',
  prereq: ['E12', 'A12'],
  problemFile: 'ROINHAU',
  examples: [
    { input: '5 3\n1 2 4 3 6\n', output: '5\n' },
    { input: '3 2\n0 0 3\n', output: '3\n' },
  ],
  maxTest: 'n = 2·10^5, B = 18',
};

import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'A7',
  slug: 'a7-ucln-euclid',
  title: 'ƯCLN, BCNN, thuật toán Euclid',
  level: 1,
  time: 'O(\\log \\min(a, b))',
  space: 'O(1)',
  prereq: ['A1'],
  problemFile: 'UCLN',
  examples: [
    { input: '3\n48 18\n7 5\n12 12\n', output: '6 144\n1 35\n12 12\n' },
    { input: '2\n1000000000 999999999\n1 1000000000\n', output: '1 999999999000000000\n1 1000000000\n' },
  ],
  maxTest: '200 000 cặp, một nửa là hai số Fibonacci liên tiếp gần 10^9',
};

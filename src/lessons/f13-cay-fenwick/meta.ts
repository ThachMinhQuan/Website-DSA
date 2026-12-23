import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'F13',
  slug: 'f13-cay-fenwick',
  title: 'Cây Fenwick (BIT)',
  level: 2,
  time: 'O(n + q log n)',
  space: 'O(n)',
  prereq: ['B9', 'A12'],
  problemFile: 'QUYLOP',
  examples: [
    { input: '8 4\n3 1 4 1 5 9 2 6\n2 2 6\n1 4 10\n2 1 8\n2 4 4\n', output: '20\n41\n11\n' },
    { input: '1 3\n7\n2 1 1\n1 1 -7\n2 1 1\n', output: '7\n0\n' },
  ],
  maxTest: 'n = q = 10^5, giá trị tới ±10^9',
};

import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'F18',
  slug: 'f18-cay-tron',
  title: 'Cây trộn (merge sort tree)',
  level: 3,
  time: 'O(n log n + q log² n)',
  space: 'O(n log n)',
  prereq: ['F15', 'B2', 'B6'],
  problemFile: 'DIEMTHI',
  examples: [
    { input: '7 3\n5 8 3 9 6 2 7\n2 6 6\n1 7 1\n3 5 9\n', output: '3\n0\n3\n' },
    { input: '1 2\n5\n1 1 4\n1 1 5\n', output: '0\n1\n' },
  ],
  maxTest: 'n = q = 5·10^4',
};

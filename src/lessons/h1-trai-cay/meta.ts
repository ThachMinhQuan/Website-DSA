import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'H1',
  slug: 'h1-trai-cay',
  title: 'Trải cây thành mảng (Euler tour)',
  level: 3,
  time: 'O((n + q) log n)',
  space: 'O(n)',
  prereq: ['G2', 'F13'],
  problemFile: 'THIDUA',
  examples: [
    { input: '7 4\n5 3 2 4 1 6 2\n1 2\n1 3\n2 4\n2 5\n3 6\n6 7\n2 2\n1 4 10\n2 1\n2 3\n', output: '8\n33\n10\n' },
    { input: '6 3\n1 2 3 4 5 6\n1 2\n2 3\n3 4\n4 5\n5 6\n2 3\n1 6 100\n2 1\n', output: '18\n121\n' },
  ],
  maxTest: 'n = q = 10^5, cây gần như một đường dài (DFS sâu 7·10^4 tầng), |a|, |x| ≤ 10^9',
};

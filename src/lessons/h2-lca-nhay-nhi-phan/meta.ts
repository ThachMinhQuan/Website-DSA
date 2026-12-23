import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'H2',
  slug: 'h2-lca-nhay-nhi-phan',
  title: 'Tổ tiên chung gần nhất bằng nhảy nhị phân',
  level: 3,
  time: 'O((n + q) log n)',
  space: 'O(n log n)',
  prereq: ['H1', 'A12'],
  problemFile: 'HOHANG',
  examples: [
    { input: '10 3\n1 1 2 2 3 4 4 7 3\n8 5\n9 10\n6 10\n', output: '2\n1\n3\n' },
    { input: '7 2\n1 2 3 1 5 6\n4 2\n7 1\n', output: '2\n1\n' },
  ],
  maxTest: 'n = q = 10^5, cây gần như một đường dài (độ sâu cỡ 9·10^4)',
};

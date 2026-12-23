import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'E9',
  slug: 'e9-doi-tien-bitset',
  title: 'Đổi tiền, đếm cách, tổng tập con dùng bitset',
  level: 2,
  time: 'O(n \\cdot S + n \\cdot \\Sigma a / 64)',
  space: 'O(S + \\Sigma a / 64)',
  prereq: ['E8'],
  problemFile: 'DOITIEN2',
  examples: [
    { input: '3 5\n1 2 5\n', output: '4\n7\n' },
    { input: '2 7\n2 4\n', output: '0\n3\n' },
  ],
  maxTest: 'n = 100, S = 50000, a_i = 10^4',
};

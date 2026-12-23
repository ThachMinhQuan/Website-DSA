import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'H3',
  slug: 'h3-lca-bang-thua',
  title: 'Tổ tiên chung gần nhất bằng bảng thưa',
  level: 3,
  time: 'O(n log n + q)',
  space: 'O(n log n)',
  prereq: ['H2', 'F12'],
  problemFile: 'ONGNUOC',
  examples: [
    { input: '6 3\n1 2 3\n1 3 5\n2 4 2\n2 5 4\n3 6 1\n4 5\n4 6\n3 3\n', output: '6\n11\n0\n' },
    { input: '8 3\n1 2 1\n2 3 1\n2 4 7\n1 5 2\n5 6 3\n6 7 1\n6 8 2\n3 4\n7 8\n4 8\n', output: '8\n3\n15\n' },
  ],
  maxTest: 'n = q = 5·10^4, ống dài tới 10^9 (khoảng cách tới 5·10^13), cây dài pha nhánh',
};

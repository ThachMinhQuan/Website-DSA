import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'A13',
  slug: 'a13-to-hop-pascal',
  title: 'Hoán vị, tổ hợp, tam giác Pascal, C(n, k) modulo',
  level: 2,
  time: 'O(N + \\log p)\\text{ chuẩn bị, } O(1)\\text{ mỗi truy vấn}',
  space: 'O(N)',
  prereq: ['A8', 'A9'],
  problemFile: 'TOHOP',
  examples: [
    { input: '4\n5 2\n10 0\n7 7\n0 0\n', output: '20 10\n1 1\n5040 1\n1 1\n' },
    { input: '3\n100 3\n1000000 500000\n1000000 1\n', output: '970200 161700\n765215884 996692777\n1000000 1000000\n' },
  ],
  maxTest: 'q = 200 000 truy vấn, n ≤ 10^6',
};

import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'K9',
  slug: 'k9-cap-diem-gan-nhat',
  title: 'Cặp điểm gần nhất',
  level: 3,
  time: 'O(n log n)',
  space: 'O(n)',
  prereq: ['B2', 'K1'],
  problemFile: 'TRAMPHAT',
  examples: [
    { input: '8\n0 0\n7 1\n2 5\n9 6\n4 2\n6 7\n1 8\n5 4\n', output: '5\n' },
    { input: '4\n3 3\n-1 2\n3 3\n5 -2\n', output: '0\n' },
  ],
  maxTest: 'n = 5·10^4 điểm phân biệt, toạ độ ±10^6; nửa số điểm dồn trên 5 cột thẳng đứng',
};

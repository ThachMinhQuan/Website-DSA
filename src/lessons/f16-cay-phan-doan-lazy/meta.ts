import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'F16',
  slug: 'f16-cay-phan-doan-lazy',
  title: 'Cây phân đoạn cập nhật lười',
  level: 3,
  time: 'O(n + q log n)',
  space: 'O(n)',
  prereq: ['F15', 'B10'],
  problemFile: 'BACTHANG',
  examples: [
    { input: '6 5\n1 2 3 4 5 6\n1 2 5 10\n2 1 6\n1 1 3 -1\n2 3 4\n2 6 6\n', output: '61\n26\n6\n' },
    { input: '1 3\n5\n1 1 1 3\n1 1 1 -10\n2 1 1\n', output: '-2\n' },
  ],
  maxTest: 'n = q = 5·10^4, nhiều đoạn dài',
};

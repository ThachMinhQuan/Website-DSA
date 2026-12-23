import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'B12',
  slug: 'b12-nen-toa-do',
  title: 'Nén tọa độ (rời rạc hóa)',
  level: 2,
  time: 'O(n \\log n)',
  space: 'O(n)',
  prereq: ['B10', 'B6'],
  problemFile: 'NENTOADO',
  examples: [
    { input: '4\n1 5\n3 8\n4 4\n10 12\n', output: '3\n11\n' },
    { input: '3\n1000000000 1000000000\n0 999999999\n0 0\n', output: '2\n1000000001\n' },
  ],
  maxTest: 'n = 200 000 đoạn, tọa độ tới 10^9',
};

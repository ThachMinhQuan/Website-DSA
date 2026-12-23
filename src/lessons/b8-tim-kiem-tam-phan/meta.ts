import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'B8',
  slug: 'b8-tim-kiem-tam-phan',
  title: 'Tìm kiếm tam phân',
  level: 3,
  time: 'O(n \\log X)',
  space: 'O(n)',
  prereq: ['B6', 'B7'],
  problemFile: 'TAMPHAN',
  examples: [
    { input: '4\n2 1\n10 3\n5 1\n30 2\n', output: '53\n' },
    { input: '3\n7 5\n7 2\n1000000000 1\n', output: '999999993\n' },
  ],
  maxTest: 'n = 20 000 điểm, tọa độ tới 10^9, trọng số tới 10^4',
};

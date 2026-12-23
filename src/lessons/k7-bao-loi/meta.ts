import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'K7',
  slug: 'k7-bao-loi',
  title: 'Bao lồi: Graham, chuỗi đơn điệu',
  level: 3,
  time: 'O(n log n)',
  space: 'O(n)',
  prereq: ['K2', 'K5', 'F3'],
  problemFile: 'HANGRAO',
  examples: [
    { input: '9\n0 0\n4 0\n2 0\n5 3\n2 2\n3 5\n0 4\n1 1\n4 0\n', output: '5\n0 0\n4 0\n5 3\n3 5\n0 4\n20\n' },
    { input: '4\n1 1\n3 3\n2 2\n3 3\n', output: '2\n1 1\n3 3\n0\n' },
  ],
  maxTest: 'n = 10^5, toạ độ ±10^6; một nửa điểm gần đường tròn bán kính 10^6',
};

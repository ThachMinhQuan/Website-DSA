import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'K10',
  slug: 'k10-duong-quet-hop-hinh-chu-nhat',
  title: 'Đường quét: diện tích hợp các hình chữ nhật',
  level: 3,
  time: 'O(n log n)',
  space: 'O(n)',
  prereq: ['F15', 'B12'],
  problemFile: 'PHUBAT',
  examples: [
    { input: '3\n1 1 5 4\n3 2 8 6\n6 0 9 3\n', output: '35\n' },
    { input: '3\n0 0 4 4\n1 1 3 3\n4 0 6 2\n', output: '20\n' },
  ],
  maxTest: 'n = 10^4 tấm ngẫu nhiên, toạ độ tới 10^9 (diện tích gần 10^18)',
};

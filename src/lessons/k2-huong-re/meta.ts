import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'K2',
  slug: 'k2-huong-re',
  title: 'Hướng rẽ của ba điểm',
  level: 2,
  time: 'O(n)',
  space: 'O(n)',
  prereq: ['K1'],
  problemFile: 'LOTRINH',
  examples: [
    { input: '7\n0 0\n3 0\n5 2\n5 5\n5 7\n5 4\n8 1\n', output: '3 0\nTTSQT\n' },
    { input: '5\n0 0\n2 2\n4 0\n2 -2\n0 0\n', output: '0 3\nPPP\n' },
  ],
  maxTest: 'n = 2·10^5, toạ độ ±10^9, nhiều đoạn thẳng hàng',
};

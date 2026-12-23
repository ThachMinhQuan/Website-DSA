import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'I10',
  slug: 'i10-automat-hau-to',
  title: 'Automat hậu tố',
  level: 4,
  time: 'O(n·σ + Σ|p|)',
  space: 'O(n·σ)',
  prereq: ['I9'],
  problemFile: 'TRACUU',
  examples: [
    { input: 'abbb\n3\nb\nbb\nab\n', output: '7\n7\n3\n2\n1\n' },
    { input: 'aaba\n2\na\nba\n', output: '5\n8\n3\n1\n' },
  ],
  maxTest: 's ngẫu nhiên trên {a, b} dài 10^5 (gần 2n trạng thái), 10^4 truy vấn dài 10',
};

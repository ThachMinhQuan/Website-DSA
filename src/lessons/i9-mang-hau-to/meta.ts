import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'I9',
  slug: 'i9-mang-hau-to',
  title: 'Mảng hậu tố và LCP',
  level: 4,
  time: 'O(n log² n)',
  space: 'O(n)',
  prereq: ['I3', 'B2'],
  problemFile: 'HAUTO',
  examples: [
    { input: 'abaab\n', output: '3 4 1 5 2\n11\n1 2 0 1\n' },
    { input: 'aaa\n', output: '3 2 1\n3\n1 2\n' },
  ],
  maxTest: 'n = 5·10^4: a…ab, cần đủ log n vòng nhân đôi',
};

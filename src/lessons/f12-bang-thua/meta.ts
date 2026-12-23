import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'F12',
  slug: 'f12-bang-thua',
  title: 'Bảng thưa (sparse table)',
  level: 2,
  time: 'O(n log n + q)',
  space: 'O(n log n)',
  prereq: ['B9', 'A12'],
  problemFile: 'DUONGMON',
  examples: [
    { input: '8 3\n5 2 7 3 9 1 6 4\n2 5\n1 8\n3 3\n', output: '2\n1\n7\n' },
    { input: '1 1\n42\n1 1\n', output: '42\n' },
  ],
  maxTest: 'n = q = 2·10^5, nửa số câu hỏi là đoạn dài',
};

import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'B15',
  slug: 'b15-chia-can',
  title: 'Chia căn',
  level: 3,
  time: 'O((n + q)\\sqrt{n})',
  space: 'O(n)',
  prereq: ['B9'],
  problemFile: 'CHIACAN',
  examples: [
    { input: '8 4\n3 1 4 1 5 9 2 6\n2 1 8\n2 2 6\n1 4 10\n2 3 7\n', output: '31\n20\n30\n' },
    { input: '5 3\n-5 0 7 -2 4\n2 3 3\n1 3 -7\n2 1 5\n', output: '7\n-10\n' },
  ],
  maxTest: 'n = q = 100 000, đoạn hỏi gần cả mảng',
};

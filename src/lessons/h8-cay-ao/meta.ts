import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'H8',
  slug: 'h8-cay-ao',
  title: 'Cây ảo',
  level: 4,
  time: 'O(n log n + Σk log k)',
  space: 'O(n log n)',
  prereq: ['H3', 'E15'],
  problemFile: 'HOPNHOM',
  examples: [
    { input: '12 2\n1 2\n1 3\n2 4\n2 5\n4 6\n4 7\n5 8\n3 9\n9 10\n9 11\n11 12\n3 6 8 12\n2 7 10\n', output: '18\n6\n' },
    { input: '6 1\n1 2\n2 3\n2 4\n4 5\n4 6\n6 1 2 3 4 5 6\n', output: '29\n' },
  ],
  maxTest: 'n = 5·10^4, 1000 câu hỏi mỗi câu 100 đỉnh khoá (tổng k = 10^5)',
};

import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'B2',
  slug: 'b2-sap-xep-tron',
  title: 'Sắp xếp trộn, đếm nghịch thế',
  level: 2,
  time: 'O(n \\log n)',
  space: 'O(n)',
  prereq: ['B1', 'C1'],
  problemFile: 'NGHICHTHE',
  examples: [
    { input: '8\n3 7 1 8 2 6 4 5\n', output: '13\n' },
    { input: '6\n2 2 1 1 3 3\n', output: '4\n' },
  ],
  maxTest: 'n = 200 000, dãy giảm dần (khoảng 2·10^10 nghịch thế)',
};

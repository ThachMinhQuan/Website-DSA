import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'G8',
  slug: 'g8-sap-xep-to-po',
  title: 'Sắp xếp tô pô',
  level: 2,
  time: 'O((n + m) log n)',
  space: 'O(n + m)',
  prereq: ['G7', 'F6'],
  problemFile: 'LICHHOC',
  examples: [
    { input: '6 6\n3 1\n5 1\n1 2\n6 2\n5 4\n2 4\n', output: '3 5 1 6 2 4\n' },
    { input: '4 4\n1 2\n2 3\n3 2\n3 4\n', output: '-1\n' },
  ],
  maxTest: 'n = m = 2·10^5, không có vòng',
};

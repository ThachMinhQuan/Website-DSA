import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'F2',
  slug: 'f2-ngan-xep-ngoac-hau-to',
  title: 'Ngăn xếp: dấu ngoặc, biểu thức hậu tố',
  level: 1,
  time: 'O(n)',
  space: 'O(n)',
  prereq: ['F1'],
  problemFile: 'NGOAC',
  examples: [
    { input: '{[()]}()\n', output: 'DUNG\n' },
    { input: '([)]\n', output: '3\n' },
  ],
  maxTest: 'n = 10^6',
};

import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'E16',
  slug: 'e16-doi-goc',
  title: 'Đổi gốc cây',
  level: 3,
  time: 'O(n)',
  space: 'O(n)',
  prereq: ['E15'],
  problemFile: 'DOIGOC',
  examples: [
    { input: '5\n1 2\n1 3\n3 4\n3 5\n', output: '6 9 5 8 8\n' },
    { input: '1\n', output: '0\n' },
  ],
  maxTest: 'n = 2·10^5',
};

import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'E5',
  slug: 'e5-lcs',
  title: 'Dãy con chung dài nhất',
  level: 2,
  time: 'O(n \\cdot m)',
  space: 'O(n \\cdot m)',
  prereq: ['E2'],
  problemFile: 'LCS',
  examples: [
    { input: 'ABCBDAB\nBDCABA\n', output: '4\nBCBA\n' },
    { input: 'abc\nxyz\n', output: '0\n\n' },
  ],
  maxTest: 'n = m = 2000',
};

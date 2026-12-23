import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'E28',
  slug: 'e28-slope-trick',
  title: 'Slope trick',
  level: 4,
  time: 'O(n log n)',
  space: 'O(n)',
  prereq: ['F6', 'E1'],
  problemFile: 'DUOI',
  examples: [
    { input: '5 2\n3 9 4 10 2\n', output: '10\n' },
    { input: '5 0\n1 8 2 9 3\n', output: '14\n' },
  ],
  maxTest: 'n = 2·10^5, a đến 10^9 ngẫu nhiên, d = 10^7',
};

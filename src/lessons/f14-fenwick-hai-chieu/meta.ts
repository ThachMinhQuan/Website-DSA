import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'F14',
  slug: 'f14-fenwick-hai-chieu',
  title: 'Cây Fenwick hai chiều',
  level: 3,
  time: 'O(q log n log m)',
  space: 'O(n·m)',
  prereq: ['F13', 'B9'],
  problemFile: 'VUONCAY',
  examples: [
    { input: '4 5 5\n1 2 3 5\n1 4 5 2\n2 1 1 4 5\n1 3 3 -1\n2 2 2 3 4\n', output: '7\n4\n' },
    { input: '1 1 3\n1 1 1 9\n1 1 1 -4\n2 1 1 1 1\n', output: '5\n' },
  ],
  maxTest: 'n = m = 500, q = 2·10^4',
};

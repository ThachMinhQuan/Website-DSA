import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'B11',
  slug: 'b11-hai-con-tro',
  title: 'Hai con trỏ, cửa sổ trượt',
  level: 2,
  time: 'O(n)',
  space: 'O(n)',
  prereq: ['B9'],
  problemFile: 'CUASO',
  examples: [
    { input: '7 9\n2 1 5 1 3 2 4\n', output: '4\n19\n' },
    { input: '4 3\n5 4 6 7\n', output: '0\n0\n' },
  ],
  maxTest: 'n = 200 000, a_i tới 10^9, S = 10^13',
};

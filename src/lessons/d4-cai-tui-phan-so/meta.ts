import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'D4',
  slug: 'd4-cai-tui-phan-so',
  title: 'Cái túi phân số',
  level: 1,
  time: 'O(n \\log n)',
  space: 'O(n)',
  prereq: ['D1'],
  problemFile: 'TUIPHANSO',
  examples: [
    { input: '4 10\n60 5\n50 4\n70 6\n30 3\n', output: '365/3\n' },
    { input: '3 50\n60 10\n100 20\n120 30\n', output: '240\n' },
  ],
  maxTest: 'n = 10^5',
};

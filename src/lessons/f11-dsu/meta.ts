import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'F11',
  slug: 'f11-dsu',
  title: 'Các tập rời nhau (DSU)',
  level: 2,
  time: 'O((n + q)·α(n))',
  space: 'O(n)',
  prereq: ['F7'],
  problemFile: 'QUANDAO',
  examples: [
    { input: '5 7\n2 1 2\n1 1 2\n1 3 4\n2 2 1\n1 2 4\n2 1 3\n2 5 1\n', output: 'NO\nYES\nYES\nNO\n2 4\n' },
    { input: '1 2\n2 1 1\n1 1 1\n', output: 'YES\n1 1\n' },
  ],
  maxTest: 'n = q = 2·10^5, có đoạn nối thành dây',
};

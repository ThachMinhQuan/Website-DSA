import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'E27',
  slug: 'e27-toi-uu-aliens',
  title: 'Tối ưu Aliens (nhân tử Lagrange)',
  level: 4,
  time: 'O(n log A)',
  space: 'O(n)',
  prereq: ['E1', 'B7'],
  problemFile: 'QUAYHANG',
  examples: [
    { input: '7 2\n4 9 3 8 2 7 6\n', output: '17\n' },
    { input: '6 2\n1 9 10 9 1 1\n', output: '18\n' },
  ],
  maxTest: 'n = 10^5, a đến 10^6, K = n/4',
};

import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'G16',
  slug: 'g16-prim',
  title: 'Cây khung nhỏ nhất: Prim',
  level: 2,
  time: 'O(m log m)',
  space: 'O(n + m)',
  prereq: ['G15', 'G11'],
  problemFile: 'CAPQUANG',
  examples: [
    { input: '6 9\n1 2 4\n1 3 1\n2 3 2\n2 4 5\n3 4 8\n3 5 10\n4 5 2\n4 6 6\n5 6 3\n', output: '13\n3 1 2 4 5\n' },
    { input: '4 2\n1 2 5\n3 4 1\n', output: '-1\n' },
  ],
  maxTest: 'n = m = 10^5, chi phí tới 10^9',
};

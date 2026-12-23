import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'E25',
  slug: 'e25-toi-uu-knuth',
  title: 'Tối ưu Knuth',
  level: 4,
  time: 'O(m^2)',
  space: 'O(m^2)',
  prereq: ['E10', 'E24'],
  problemFile: 'XEGO',
  examples: [
    { input: '10 3\n2 4 7\n', output: '20\n' },
    { input: '8 7\n1 2 3 4 5 6 7\n', output: '24\n' },
  ],
  maxTest: 'm = 1000, L = 10^9',
};

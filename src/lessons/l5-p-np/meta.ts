import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'L5',
  slug: 'l5-p-np',
  title: 'Lớp P, NP, NP-khó và cách tiếp cận',
  level: 3,
  time: 'O(2^n)',
  space: 'O(2^n)',
  prereq: ['C3', 'C9', 'E9'],
  problemFile: 'CHIAQUA',
  examples: [
    { input: '5\n3 3 2 2 2\n', output: '0 2\n' },
    { input: '7\n8 7 6 5 4 3 2\n', output: '1 1\n' },
  ],
  maxTest: 'n = 20, a_i ngẫu nhiên tới 10^9 (2^19 tổng)',
};

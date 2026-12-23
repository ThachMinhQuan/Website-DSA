import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'E12',
  slug: 'e12-qhd-bitmask',
  title: 'Quy hoạch động bitmask: người du lịch, phân công',
  level: 3,
  time: 'O(2^n \\cdot n^2)',
  space: 'O(2^n \\cdot n)',
  prereq: ['E1', 'A12'],
  problemFile: 'DULICH',
  examples: [
    { input: '4\n0 10 15 20\n10 0 35 25\n15 35 0 30\n20 25 30 0\n', output: '80\n1 3 4 2 1\n' },
    { input: '2\n0 7\n7 0\n', output: '14\n1 2 1\n' },
  ],
  maxTest: 'n = 16',
};

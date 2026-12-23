import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'E15',
  slug: 'e15-qhd-tren-cay',
  title: 'Quy hoạch động trên cây',
  level: 3,
  time: 'O(n)',
  space: 'O(n)',
  prereq: ['E1', 'G3'],
  problemFile: 'TIEC',
  examples: [
    { input: '7\n3 2 1 10 1 4 5\n1 2\n1 3\n2 4\n2 5\n3 6\n3 7\n', output: '23\n' },
    { input: '1\n9\n', output: '9\n' },
  ],
  maxTest: 'n = 2·10^5',
};

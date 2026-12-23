import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'F4',
  slug: 'f4-hang-doi-vong',
  title: 'Hàng đợi, hàng đợi hai đầu, hàng đợi vòng',
  level: 1,
  time: 'O(q)',
  space: 'O(K)',
  prereq: ['F1'],
  problemFile: 'HANGVONG',
  examples: [
    { input: '3 7\n1 5\n1 6\n2 4\n1 9\n3\n4\n3\n', output: 'FULL\n4\n6\n5\n0\n' },
    { input: '2 3\n3\n4\n1 7\n', output: 'EMPTY\nEMPTY\n1\n' },
  ],
  maxTest: 'K = 1000, q = 2·10^5',
};

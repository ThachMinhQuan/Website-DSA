import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'F9',
  slug: 'f9-cay-avl',
  title: 'Cây cân bằng AVL',
  level: 3,
  time: 'O(q log q)',
  space: 'O(q)',
  prereq: ['F8'],
  problemFile: 'AVL',
  examples: [
    { input: '7\n1 1\n1 2\n1 3\n2 1\n1 5\n1 4\n2 5\n', output: '1\n2\n3\n2 1 4 3 5\n' },
    { input: '2\n2 3\n2 4\n', output: '-1\n-1\n0\nEMPTY\n' },
  ],
  maxTest: 'q = 5·10^4, có đoạn khoá tăng dần dài',
};

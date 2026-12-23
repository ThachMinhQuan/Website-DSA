import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'C4',
  slug: 'c4-sinh-hoan-vi',
  title: 'Sinh hoán vị',
  level: 1,
  time: 'O(k \\cdot n)',
  space: 'O(n)',
  prereq: ['C3'],
  problemFile: 'HOANVI',
  examples: [
    { input: '3 10\n1 2 3\n', output: '1 3 2\n2 1 3\n2 3 1\n3 1 2\n3 2 1\n' },
    { input: '4 2\n2 4 3 1\n', output: '3 1 2 4\n3 1 4 2\n' },
  ],
  maxTest: 'n = 10, k = 100 000',
};

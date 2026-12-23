import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'C12',
  slug: 'c12-cdq',
  title: 'Chia để trị CDQ',
  level: 4,
  time: 'O(n \\log^2 n)',
  space: 'O(n)',
  prereq: ['B2', 'F13', 'C10'],
  problemFile: 'CDQ',
  examples: [
    { input: '5\n3 4\n1 2\n3 3\n2 5\n4 4\n', output: '0 0 1 1 3\n' },
    { input: '4\n2 2\n2 2\n2 2\n1 3\n', output: '0 1 2 0\n' },
  ],
  maxTest: 'n = 4·10^4',
};

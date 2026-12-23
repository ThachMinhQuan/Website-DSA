import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'G9',
  slug: 'g9-cau-khop',
  title: 'Cầu và đỉnh khớp',
  level: 2,
  time: 'O(n + m)',
  space: 'O(n + m)',
  prereq: ['G2', 'G5'],
  problemFile: 'MANGCAP',
  examples: [
    { input: '7 8\n1 2\n2 3\n3 1\n3 4\n4 5\n5 6\n6 4\n6 7\n', output: '3 3 4 6\n2\n3 4\n6 7\n' },
    { input: '5 5\n1 2\n2 3\n3 4\n4 5\n5 1\n', output: '0\n0\n' },
  ],
  maxTest: 'n = m = 10^5, có đường đi dài n đỉnh',
};

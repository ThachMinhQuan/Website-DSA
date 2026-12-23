import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'G11',
  slug: 'g11-dijkstra',
  title: 'Dijkstra',
  level: 2,
  time: 'O((n + m) \\log m)',
  space: 'O(n + m)',
  prereq: ['G3', 'F6'],
  problemFile: 'DUONGDI',
  examples: [
    { input: '5 7 1\n1 2 4\n1 3 1\n3 2 2\n2 4 1\n3 4 5\n4 5 3\n5 1 2\n', output: '0 3 1 4 7\n' },
    { input: '4 2 2\n2 3 0\n4 1 7\n', output: '-1 0 0 -1\n' },
  ],
  maxTest: 'n = 100 000, m = 200 000',
};

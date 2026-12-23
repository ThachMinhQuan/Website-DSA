import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'G12',
  slug: 'g12-bfs-01',
  title: 'BFS 0-1',
  level: 3,
  time: 'O(n + m)',
  space: 'O(n + m)',
  prereq: ['G3', 'G11', 'F4'],
  problemFile: 'THUPHI',
  examples: [
    { input: '6 7 1\n1 2 1\n1 3 0\n3 4 1\n2 4 0\n4 5 0\n3 5 1\n5 6 1\n', output: '0 1 0 1 1 2\n' },
    { input: '4 1 2\n1 2 1\n', output: '1 0 -1 -1\n' },
  ],
  maxTest: 'n = m = 2·10^5, có đường đi qua mọi đỉnh',
};

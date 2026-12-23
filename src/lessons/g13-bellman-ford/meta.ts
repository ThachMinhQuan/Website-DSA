import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'G13',
  slug: 'g13-bellman-ford',
  title: 'Bellman-Ford, SPFA, chu trình âm',
  level: 3,
  time: 'O(n · m)',
  space: 'O(n + m)',
  prereq: ['G11'],
  problemFile: 'DOIDIEM',
  examples: [
    { input: '4 5 1\n1 2 4\n1 3 2\n3 2 -3\n2 4 1\n3 4 5\n', output: '0 -1 2 0\n' },
    { input: '5 5 1\n1 2 1\n2 3 -2\n3 2 1\n3 4 2\n5 1 1\n', output: '0 -INF -INF -INF INF\n' },
  ],
  maxTest: 'n = 1000, m = 5000, cạnh xếp ngược nên cần đủ n − 1 vòng',
};

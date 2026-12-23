import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'G14',
  slug: 'g14-floyd',
  title: 'Floyd-Warshall, bao đóng bắc cầu',
  level: 2,
  time: 'O(n³ + q)',
  space: 'O(n²)',
  prereq: ['G11', 'G13'],
  problemFile: 'DULICH',
  examples: [
    { input: '4 6\n1 2 5\n2 3 -2\n1 3 4\n3 4 1\n4 2 3\n2 1 2\n4\n1 4\n4 1\n3 2\n2 2\n', output: '4\n5\n4\n0\n' },
    { input: '4 3\n1 2 3\n2 3 4\n4 3 1\n3\n1 3\n3 1\n4 2\n', output: '7\n-1\n-1\n' },
  ],
  maxTest: 'n = 150, m = 20000, q = 10^5, có cạnh âm',
};

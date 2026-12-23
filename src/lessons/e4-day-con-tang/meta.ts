import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'E4',
  slug: 'e4-day-con-tang',
  title: 'Dãy con tăng dài nhất, O(n²) và O(n log n)',
  level: 2,
  time: 'O(n \\log n)',
  space: 'O(n)',
  prereq: ['E1', 'B6'],
  problemFile: 'LIS',
  examples: [
    { input: '8\n3 1 4 1 5 9 2 6\n', output: '4\n' },
    { input: '5\n5 5 5 5 5\n', output: '1\n' },
  ],
  maxTest: 'n = 2·10^5',
};

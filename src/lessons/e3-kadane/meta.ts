import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'E3',
  slug: 'e3-kadane',
  title: 'Đoạn con có tổng lớn nhất (Kadane)',
  level: 1,
  time: 'O(n)',
  space: 'O(1)',
  prereq: ['E1'],
  problemFile: 'KADANE',
  examples: [
    { input: '9\n-2 1 -3 4 -1 2 1 -5 4\n', output: '6\n4 7\n' },
    { input: '3\n-5 -2 -8\n', output: '-2\n2 2\n' },
  ],
  maxTest: 'n = 2·10^5',
};

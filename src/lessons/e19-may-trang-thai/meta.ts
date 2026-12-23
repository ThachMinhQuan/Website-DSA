import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'E19',
  slug: 'e19-may-trang-thai',
  title: 'Quy hoạch động theo máy trạng thái',
  level: 2,
  time: 'O(n)',
  space: 'O(1)',
  prereq: ['E1'],
  problemFile: 'COPHIEU2',
  examples: [
    { input: '5\n1 2 3 0 2\n', output: '3\n' },
    { input: '5\n9 7 5 3 1\n', output: '0\n' },
  ],
  maxTest: 'n = 2·10^5',
};

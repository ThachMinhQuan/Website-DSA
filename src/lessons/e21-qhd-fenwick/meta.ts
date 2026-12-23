import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'E21',
  slug: 'e21-qhd-fenwick',
  title: 'Kết hợp cây Fenwick, cây phân đoạn',
  level: 3,
  time: 'O(n \\log n)',
  space: 'O(n)',
  prereq: ['E4', 'F13'],
  problemFile: 'TANGMAX',
  examples: [
    { input: '6\n3 1 4 1 5 9\n', output: '21\n' },
    { input: '5\n9 7 5 3 1\n', output: '9\n' },
  ],
  maxTest: 'n = 2·10^5, a_i ≤ 10^9',
};

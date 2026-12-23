import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'D3',
  slug: 'd3-doi-tien',
  title: 'Đổi tiền và khi nào tham lam sai',
  level: 1,
  time: 'O(k \\cdot S)',
  space: 'O(S)',
  prereq: ['D1'],
  problemFile: 'DOITIEN',
  examples: [
    { input: '3 6\n1 3 4\n', output: '3\n2\n' },
    { input: '4 18\n1 2 5 10\n', output: '4\n4\n' },
    { input: '2 6\n4 3\n', output: '-1\n2\n' },
  ],
  maxTest: 'k = 100, S = 10^4',
};

import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'E22',
  slug: 'e22-hang-doi-don-dieu',
  title: 'Tối ưu bằng hàng đợi đơn điệu',
  level: 3,
  time: 'O(n)',
  space: 'O(n)',
  prereq: ['E1', 'F5'],
  problemFile: 'NHAYDA',
  examples: [
    { input: '8 3\n2 -5 -1 4 -8 -3 -2 6\n', output: '10\n' },
    { input: '5 2\n-1 -2 -3 -4 -5\n', output: '-9\n' },
  ],
  maxTest: 'n = 5·10^5, k = 1000',
};

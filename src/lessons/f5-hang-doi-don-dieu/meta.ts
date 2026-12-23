import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'F5',
  slug: 'f5-hang-doi-don-dieu',
  title: 'Hàng đợi đơn điệu: min, max trên cửa sổ trượt',
  level: 2,
  time: 'O(n)',
  space: 'O(n)',
  prereq: ['F4', 'F3'],
  problemFile: 'CUASO',
  examples: [
    { input: '8 3\n1 3 -1 -3 5 3 6 7\n', output: '-1 -3 -3 -3 3 3\n3 3 5 5 6 7\n' },
    { input: '4 1\n5 -2 7 0\n', output: '5 -2 7 0\n5 -2 7 0\n' },
  ],
  maxTest: 'n = 2·10^5, k = 1000',
};

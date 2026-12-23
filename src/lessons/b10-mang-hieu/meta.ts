import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'B10',
  slug: 'b10-mang-hieu',
  title: 'Mảng hiệu một và hai chiều',
  level: 2,
  time: 'O(nm + k)',
  space: 'O(nm)',
  prereq: ['B9'],
  problemFile: 'MANGHIEU',
  examples: [
    { input: '3 4 2\n1 1 2 3 5\n2 2 3 4 -2\n', output: '5 5 5 0\n5 3 3 -2\n0 -2 -2 -2\n' },
    { input: '1 6 3\n1 2 1 4 3\n1 3 1 6 1\n1 1 1 1 7\n', output: '7 3 4 4 1 1\n' },
  ],
  maxTest: 'Lưới 500 × 500, 100 000 lần cập nhật, |v| tới 10^9',
};

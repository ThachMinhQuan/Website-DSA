import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'B7',
  slug: 'b7-nhi-phan-theo-dap-an',
  title: 'Tìm kiếm nhị phân theo kết quả',
  level: 2,
  time: 'O(n \\log A)',
  space: 'O(n)',
  prereq: ['B6'],
  problemFile: 'CATGO',
  examples: [
    { input: '4 11\n802 743 457 539\n', output: '200\n' },
    { input: '3 7\n5 9 2\n', output: '2\n' },
    { input: '2 10\n3 4\n', output: '0\n' },
  ],
  maxTest: 'n = 100 000 khúc gỗ dài tới 10^9, m tới 2·10^9',
};

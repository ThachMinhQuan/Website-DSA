import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'G1',
  slug: 'g1-bieu-dien-do-thi',
  title: 'Biểu diễn đồ thị: ma trận kề, danh sách kề, danh sách cạnh',
  level: 1,
  time: 'O(q log n + n)',
  space: 'O(n + q)',
  prereq: ['F10'],
  problemFile: 'BANBE',
  examples: [
    { input: '5 6\n1 1 2\n1 2 3\n1 1 3\n1 4 1\n2 2 1\n1 5 3\n', output: '2 3 4\n1 3\n3 1 2 5\n1 1\n1 3\n' },
    { input: '3 4\n1 1 2\n1 2 3\n2 2 1\n2 3 2\n', output: '0\n0\n0\n' },
  ],
  maxTest: 'n = 10^5, q = 2·10^5 thêm/xoá ngẫu nhiên',
};

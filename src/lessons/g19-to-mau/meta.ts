import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'G19',
  slug: 'g19-to-mau',
  title: 'Tô màu đồ thị, đồ thị phẳng',
  level: 3,
  time: 'O(n²) tham lam; quay lui tệ nhất cỡ kⁿ',
  space: 'O(n)',
  prereq: ['G6', 'G18'],
  problemFile: 'PHATSONG',
  examples: [
    { input: '6 6\n1 4\n1 6\n3 2\n3 6\n5 2\n5 4\n', output: '2\n1 2 1 2 1 2\n' },
    { input: '5 7\n1 2\n2 3\n3 4\n4 5\n5 1\n1 3\n1 4\n', output: '3\n1 2 3 2 3\n' },
  ],
  maxTest: 'n = 13: 7 trạm lẻ loi đứng trước 6 trạm nối đủ với nhau (thử 5 màu phải duyệt mọi cách tô 7 trạm đầu)',
};

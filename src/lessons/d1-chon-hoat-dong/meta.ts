import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'D1',
  slug: 'd1-chon-hoat-dong',
  title: 'Chọn nhiều hoạt động nhất',
  level: 1,
  time: 'O(n \\log n)',
  space: 'O(n)',
  prereq: ['B1'],
  problemFile: 'HOATDONG',
  examples: [
    { input: '7\n1 4\n3 5\n0 6\n5 7\n3 8\n5 9\n8 11\n', output: '3\n' },
    { input: '4\n0 10\n1 3\n4 6\n7 9\n', output: '3\n' },
  ],
  maxTest: 'n = 2·10^5',
};

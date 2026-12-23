import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'L3',
  slug: 'l3-sinh-test-doi-chieu',
  title: 'Sinh dữ liệu và đối chiếu với vét cạn',
  level: 2,
  time: 'O(R·n²)',
  space: 'O(n)',
  prereq: ['L2', 'E3'],
  problemFile: 'TIMLOI',
  examples: [
    { input: '20 30 6 -10 10\n', output: '7\n3\n-2 -3 -7\n-2 0\n' },
    { input: '1 100 5 0 9\n', output: 'KHONG\n' },
  ],
  maxTest: 'R = 1000, nmax = 30, giá trị trong [0, 1000]: chạy đủ 1000 lượt mà không thấy lỗi',
};

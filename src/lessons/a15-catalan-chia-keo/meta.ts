import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'A15',
  slug: 'a15-catalan-chia-keo',
  title: 'Số Catalan, bài toán chia kẹo Euler',
  level: 3,
  time: 'O(N)\\text{ chuẩn bị, } O(1)\\text{ mỗi truy vấn}',
  space: 'O(N)',
  prereq: ['A13'],
  problemFile: 'CATALAN',
  examples: [
    { input: '5\ncat 0\ncat 3\ncat 10\nkeo 5 3\nkeo 0 4\n', output: '1\n5\n16796\n21\n1\n' },
    { input: '3\ncat 1000000\nkeo 1000000 1000000\nkeo 7 1\n', output: '70646122\n96075800\n1\n' },
  ],
  maxTest: 'q = 200 000 truy vấn, n, k ≤ 10^6 (bảng giai thừa đến 2·10^6)',
};

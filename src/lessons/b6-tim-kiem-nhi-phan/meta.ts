import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'B6',
  slug: 'b6-tim-kiem-nhi-phan',
  title: 'Tìm kiếm tuần tự, tìm kiếm nhị phân, cận dưới, cận trên',
  level: 1,
  time: 'O(\\log n)\\text{ mỗi truy vấn}',
  space: 'O(1)\\text{ ngoài mảng}',
  prereq: ['A1', 'B1'],
  problemFile: 'TIMKIEM',
  examples: [
    { input: '8 3\n1 3 3 5 7 7 7 9\n7 4 10\n', output: '5 3\n4 0\n9 0\n' },
    { input: '1 2\n5\n5 6\n', output: '1 1\n2 0\n' },
  ],
  maxTest: 'n = q = 200 000',
};

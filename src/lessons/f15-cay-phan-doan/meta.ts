import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'F15',
  slug: 'f15-cay-phan-doan',
  title: 'Cây phân đoạn (segment tree)',
  level: 2,
  time: 'O(n)\\text{ xây, } O(\\log n)\\text{ mỗi truy vấn}',
  space: 'O(n)',
  prereq: ['B9', 'C1'],
  problemFile: 'DOANSUM',
  examples: [
    { input: '6 4\n2 -1 5 3 0 4\n2 2 5\n1 3 -2\n2 2 5\n2 1 6\n', output: '7\n0\n6\n' },
    { input: '1 2\n7\n2 1 1\n1 1 -3\n', output: '7\n' },
  ],
  maxTest: 'n = q = 200 000',
};

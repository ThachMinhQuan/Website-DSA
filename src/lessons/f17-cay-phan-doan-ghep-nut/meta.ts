import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'F17',
  slug: 'f17-cay-phan-doan-ghep-nut',
  title: 'Cây phân đoạn với nút mang thông tin ghép',
  level: 3,
  time: 'O(n + q log n)',
  space: 'O(n)',
  prereq: ['F15', 'E3'],
  problemFile: 'LAILO',
  examples: [
    { input: '6 4\n3 -5 4 -1 2 -8\n2 1 6\n2 1 2\n1 2 6\n2 1 4\n', output: '5\n3\n13\n' },
    { input: '5 2\n-4 -2 -7 -1 -9\n2 1 5\n2 1 3\n', output: '-1\n-2\n' },
  ],
  maxTest: 'n = q = 5·10^4',
};

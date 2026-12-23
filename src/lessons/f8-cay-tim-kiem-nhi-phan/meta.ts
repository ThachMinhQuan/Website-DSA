import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'F8',
  slug: 'f8-cay-tim-kiem-nhi-phan',
  title: 'Cây tìm kiếm nhị phân',
  level: 1,
  time: 'O(q·h)',
  space: 'O(q)',
  prereq: ['F7', 'B6'],
  problemFile: 'BST',
  examples: [
    { input: '9\n1 5\n1 3\n1 8\n1 7\n1 9\n3 7\n2 5\n3 7\n3 4\n', output: '2\n0\n-1\n7 3 8 9\n' },
    { input: '4\n1 7\n2 7\n3 7\n2 7\n', output: '-1\nEMPTY\n' },
  ],
  maxTest: 'q = 5·10^4, khoá ngẫu nhiên',
};

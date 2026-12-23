import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'F22',
  slug: 'f22-cay-phan-doan-ben-vung',
  title: 'Cây phân đoạn bền vững',
  level: 4,
  time: 'O((n + q) log n)',
  space: 'O(n + q log n)',
  prereq: ['F15'],
  problemFile: 'SODIEM',
  examples: [
    { input: '5 6\n3 1 4 1 5\n2 0 2 4\n1 0 3 10\n2 1 2 4\n1 0 1 0\n2 2 1 5\n2 1 1 5\n', output: '6\n12\n11\n20\n' },
    { input: '3 5\n5 5 5\n1 0 2 7\n1 1 2 9\n1 2 2 5\n2 3 1 3\n2 2 2 2\n', output: '15\n9\n' },
  ],
  maxTest: 'n = q = 5·10^4, |a[i]| ≤ 10^9, phiên bản chọn ngẫu nhiên',
};

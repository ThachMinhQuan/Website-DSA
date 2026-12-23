import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'B13',
  slug: 'b13-bang-bam',
  title: 'Bảng băm',
  level: 2,
  time: 'O(1) trung bình mỗi thao tác',
  space: 'O(M + q)',
  prereq: ['A1'],
  problemFile: 'BANGBAM',
  examples: [
    { input: '7\n1 5\n1 200008\n3 5\n3 200008\n2 5\n3 5\n3 200008\n', output: '1\n1\n0\n1\n' },
    { input: '5\n3 42\n2 42\n1 42\n1 42\n3 42\n', output: '0\n1\n' },
  ],
  maxTest: 'q = 200 000 thao tác, khóa ngẫu nhiên tới 10^9',
};

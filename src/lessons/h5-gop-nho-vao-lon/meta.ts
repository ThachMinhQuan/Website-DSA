import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'H5',
  slug: 'h5-gop-nho-vao-lon',
  title: 'Gộp nhỏ vào lớn',
  level: 3,
  time: 'O(n log² n) với set, O(n log n) với bảng băm',
  space: 'O(n)',
  prereq: ['H1', 'F10'],
  problemFile: 'SACMAU',
  examples: [
    { input: '8\n1 2 1 3 2 2 4 1\n1 2\n1 3\n2 4\n2 5\n3 6\n3 7\n7 8\n', output: '4 2 3 1 1 1 2 1\n' },
    { input: '7\n1 2 3 4 5 6 7\n1 2\n1 3\n2 4\n2 5\n3 6\n3 7\n', output: '7 3 3 1 1 1 1\n' },
  ],
  maxTest: 'n = 10^5, cây nhị phân đầy đủ, màu gần như khác nhau hết (mỗi màu bị chuyển cỡ log n lần)',
};

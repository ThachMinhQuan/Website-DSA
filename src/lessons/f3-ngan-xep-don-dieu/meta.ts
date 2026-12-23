import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'F3',
  slug: 'f3-ngan-xep-don-dieu',
  title: 'Ngăn xếp đơn điệu: hình chữ nhật lớn nhất',
  level: 2,
  time: 'O(n)',
  space: 'O(n)',
  prereq: ['F2'],
  problemFile: 'BIEUDO',
  examples: [
    { input: '7\n2 1 5 6 2 3 1\n', output: '10\n' },
    { input: '4\n3 3 3 3\n', output: '12\n' },
  ],
  maxTest: 'n = 5·10^5, h_i ≤ 10^9',
};

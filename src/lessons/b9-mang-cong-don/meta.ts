import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'B9',
  slug: 'b9-mang-cong-don',
  title: 'Mảng cộng dồn một và hai chiều',
  level: 1,
  time: 'O(nm + q)',
  space: 'O(nm)',
  prereq: ['A1'],
  problemFile: 'CONGDON',
  examples: [
    { input: '3 4 3\n1 2 3 4\n5 6 7 8\n9 10 11 12\n2 2 3 3\n1 1 3 4\n2 4 2 4\n', output: '34\n78\n8\n' },
    { input: '1 6 2\n3 -1 4 1 -5 9\n1 2 1 5\n1 1 1 6\n', output: '-1\n11\n' },
  ],
  maxTest: 'Lưới 500 × 500, 100 000 truy vấn',
};

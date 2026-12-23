import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'B3',
  slug: 'b3-sap-xep-nhanh',
  title: 'Sắp xếp nhanh, tìm phần tử thứ k',
  level: 2,
  time: 'O(n \\log n)\\text{ trung bình; tìm thứ k } O(n)\\text{ trung bình}',
  space: 'O(\\log n)\\text{ ngăn xếp đệ quy}',
  prereq: ['B1', 'C1'],
  problemFile: 'SAPNHANH',
  examples: [
    { input: '8 3\n5 3 8 1 9 2 7 4\n', output: '1 2 3 4 5 7 8 9\n3\n' },
    { input: '6 4\n2 2 2 1 2 1\n', output: '1 1 2 2 2 2\n2\n' },
  ],
  maxTest: 'n = 100 000 số ngẫu nhiên, k = n/2',
};

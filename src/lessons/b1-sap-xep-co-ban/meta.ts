import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'B1',
  slug: 'b1-sap-xep-co-ban',
  title: 'Sắp xếp nổi bọt, chọn, chèn',
  level: 1,
  time: 'O(n^2)',
  space: 'O(1)\\text{ ngoài mảng}',
  prereq: ['A1'],
  problemFile: 'SAPXEP',
  examples: [
    { input: '5\n5 2 4 1 3\n', output: '1 2 3 4 5\n7 3\n' },
    { input: '6\n3 3 1 2 2 1\n', output: '1 1 2 2 3 3\n10 4\n' },
  ],
  maxTest: 'n = 1000, dãy giảm dần (nhiều đổi chỗ nhất)',
};

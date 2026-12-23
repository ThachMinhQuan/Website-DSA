import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'B4',
  slug: 'b4-sap-xep-vun-dong',
  title: 'Sắp xếp vun đống',
  level: 2,
  time: 'O(n \\log n)\\text{; dựng heap } O(n)',
  space: 'O(1)\\text{ ngoài mảng}',
  prereq: ['B1'],
  problemFile: 'VUNDONG',
  examples: [
    { input: '7\n4 10 3 5 1 8 6\n', output: '10 5 8 4 1 3 6\n1 3 4 5 6 8 10\n' },
    { input: '5\n1 2 3 4 5\n', output: '5 4 3 1 2\n1 2 3 4 5\n' },
  ],
  maxTest: 'n = 200 000 số ngẫu nhiên',
};

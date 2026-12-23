import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'C7',
  slug: 'c7-ma-di-tuan',
  title: 'Mã đi tuần (quay lui và quy tắc Warnsdorff)',
  level: 2,
  time: '\\approx O(n^2) \\text{ với Warnsdorff, } O(8^{n^2}) \\text{ xấu nhất}',
  space: 'O(n^2)',
  prereq: ['C3', 'C6'],
  problemFile: 'MADITUAN',
  examples: [
    { input: '5 1 1\n', output: '1 12 23 18 7\n22 17 8 13 24\n11 2 25 6 19\n16 21 4 9 14\n3 10 15 20 5\n' },
    { input: '5 1 2\n', output: '-1\n' },
  ],
  maxTest: 'n = 10, xuất phát ở ô (1, 2)',
};

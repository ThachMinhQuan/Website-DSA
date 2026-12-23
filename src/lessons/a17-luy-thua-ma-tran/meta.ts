import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'A17',
  slug: 'a17-luy-thua-ma-tran',
  title: 'Nhân ma trận, lũy thừa ma trận',
  level: 3,
  time: 'O(k^3 \\log n)\\text{ mỗi truy vấn}',
  space: 'O(k^2)',
  prereq: ['A9'],
  problemFile: 'MATRAN',
  examples: [
    { input: '2\n1 1\n0 1\n4\n0 1 10 90\n', output: '0\n1\n55\n210345902\n' },
    { input: '3\n1 1 1\n0 0 1\n2\n1000000000000000000 5\n', output: '913728402\n4\n' },
    { input: '1\n2\n1\n1\n50\n', output: '898961331\n' },
  ],
  maxTest: 'k = 10, q = 10 truy vấn n gần 10^18',
};

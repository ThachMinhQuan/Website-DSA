import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'K12',
  slug: 'k12-giao-nua-mat-phang',
  title: 'Giao nửa mặt phẳng',
  level: 4,
  time: 'O(n log n)',
  space: 'O(n)',
  prereq: ['K8', 'K7', 'F5'],
  problemFile: 'ANTOAN',
  examples: [
    { input: '4 6\n-6 -2 6 0\n0 -1 6 0\n2 -6 4 6\n4 6 -6 2\n', output: '4\n1 3 4 7\n' },
    { input: '3 4\n0 1 3 1\n2 1 -1 1\n-4 -4 4 4\n', output: '0\n' },
  ],
  maxTest: 'n = 10^4, L = 10^4; các đường gần tiếp xúc một đường tròn bán kính 6000 (miền khoảng 800 cạnh)',
};

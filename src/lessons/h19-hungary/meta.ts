import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'H19',
  slug: 'h19-hungary',
  title: 'Thuật toán Hungary',
  level: 4,
  time: 'O(n³)',
  space: 'O(n²)',
  prereq: ['H13'],
  problemFile: 'PHANCONG',
  examples: [
    { input: '4\n9 2 7 8\n6 4 3 7\n5 8 1 8\n7 6 9 4\n', output: '13\n2 1 3 4\n' },
    { input: '3\n1 2 9\n2 9 9\n9 9 3\n', output: '7\n2 1 3\n' },
  ],
  maxTest: 'n = 150, a[i][j] ≈ 44 · i · j: cách giao tốt nhất ngược chiều, phải đảo đường dài cho mỗi thợ',
};

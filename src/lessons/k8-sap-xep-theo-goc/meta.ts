import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'K8',
  slug: 'k8-sap-xep-theo-goc',
  title: 'Sắp xếp theo góc',
  level: 3,
  time: 'O(n log n)',
  space: 'O(n)',
  prereq: ['K2', 'B2'],
  problemFile: 'RADAR',
  examples: [
    { input: '7\n2 1\n-1 3\n0 -2\n4 2\n-3 0\n1 -1\n3 0\n', output: '7 1 4 2 5 3 6\n' },
    { input: '5\n1 1\n-2 -2\n2 2\n1 1\n-1 -1\n', output: '1 4 3 5 2\n' },
  ],
  maxTest: 'n = 5·10^4, toạ độ ±10^6; 25% cùng hướng với điểm khác, 15% trên trục',
};

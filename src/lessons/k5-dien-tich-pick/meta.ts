import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'K5',
  slug: 'k5-dien-tich-pick',
  title: 'Diện tích đa giác, định lý Pick',
  level: 2,
  time: 'O(n log C)',
  space: 'O(n)',
  prereq: ['K1'],
  problemFile: 'VUONCAY',
  examples: [
    { input: '5\n0 0\n6 0\n6 3\n3 5\n0 3\n', output: '24\n14 18\n' },
    { input: '3\n0 0\n3 1\n1 2\n', output: '2.5\n3 2\n' },
  ],
  maxTest: 'n = 10^5 đỉnh hình sao, toạ độ ±10^6',
};

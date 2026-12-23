import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'K6',
  slug: 'k6-diem-trong-da-giac',
  title: 'Điểm nằm trong đa giác',
  level: 3,
  time: 'O(n · q)',
  space: 'O(n)',
  prereq: ['K3', 'K5'],
  problemFile: 'HONUOC',
  examples: [
    { input: '5 6\n0 0\n8 0\n8 6\n4 2\n0 6\n2 2\n4 4\n8 3\n4 2\n1 2\n9 0\n', output: 'TRONG\nNGOAI\nBIEN\nBIEN\nTRONG\nNGOAI\n' },
    { input: '3 4\n0 0\n6 0\n0 6\n1 1\n3 3\n4 3\n-1 0\n', output: 'TRONG\nBIEN\nNGOAI\nNGOAI\n' },
  ],
  maxTest: 'n = 1000 đỉnh hình sao, q = 1000, toạ độ ±10^6; 30% điểm trên biên',
};

import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'E2',
  slug: 'e2-duong-di-tren-luoi',
  title: 'Đường đi trên lưới',
  level: 1,
  time: 'O(m \\cdot n)',
  space: 'O(m \\cdot n)',
  prereq: ['E1'],
  problemFile: 'LUOI',
  examples: [
    { input: '3 4\n1 3 -2 4\n2 -5 6 1\n-1 2 3 1\n', output: '12\nRRDDR\n' },
    { input: '1 1\n-7\n', output: '-7\n\n' },
  ],
  maxTest: 'm = n = 500',
};

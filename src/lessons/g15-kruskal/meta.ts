import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'G15',
  slug: 'g15-kruskal',
  title: 'Cây khung nhỏ nhất: Kruskal',
  level: 2,
  time: 'O(m log m)',
  space: 'O(n + m)',
  prereq: ['F11', 'B2'],
  problemFile: 'KEODIEN',
  examples: [
    { input: '6 9\n1 2 4\n1 3 1\n2 3 2\n2 4 5\n3 4 8\n3 5 10\n4 5 2\n4 6 6\n5 6 3\n', output: '13\n' },
    { input: '5 4\n1 2 3\n2 3 1\n1 3 2\n4 5 7\n', output: '-1\n' },
  ],
  maxTest: 'n = m = 2·10^5, chi phí tới 10^9',
};

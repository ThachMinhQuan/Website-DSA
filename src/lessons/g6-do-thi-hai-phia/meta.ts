import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'G6',
  slug: 'g6-do-thi-hai-phia',
  title: 'Kiểm tra đồ thị hai phía',
  level: 2,
  time: 'O(n + m)',
  space: 'O(n + m)',
  prereq: ['G3', 'G5'],
  problemFile: 'CHIADOI',
  examples: [
    { input: '6 7\n1 2\n2 3\n3 4\n4 1\n4 5\n5 6\n6 4\n', output: 'NO\n3\n5 4 6\n' },
    { input: '7 7\n1 2\n1 4\n2 3\n3 4\n4 5\n5 6\n6 7\n', output: 'YES\n1 2 1 2 1 2 1\n' },
  ],
  maxTest: 'n = m = 2·10^5, đồ thị hai phía (phải tô hết)',
};

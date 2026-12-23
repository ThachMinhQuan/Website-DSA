import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'G17',
  slug: 'g17-euler',
  title: 'Đường đi, chu trình Euler',
  level: 2,
  time: 'O(n + m)',
  space: 'O(n + m)',
  prereq: ['G2'],
  problemFile: 'PHATBAO',
  examples: [
    { input: '5 6\n1 2\n2 3\n3 1\n3 4\n4 5\n5 3\n', output: 'YES\n1 2 3 4 5 3 1\n' },
    { input: '4 3\n1 2\n1 3\n1 4\n', output: 'NO\n' },
  ],
  maxTest: 'n = 5·10^4, m = 10^5, mọi đỉnh bậc chẵn',
};

import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'G10',
  slug: 'g10-tplt-manh',
  title: 'Thành phần liên thông mạnh: Tarjan, Kosaraju',
  level: 2,
  time: 'O(n + m)',
  space: 'O(n + m)',
  prereq: ['G9', 'G8'],
  problemFile: 'LOANTIN',
  examples: [
    { input: '8 10\n1 2\n2 3\n3 1\n3 4\n4 5\n5 4\n6 5\n6 7\n7 6\n8 7\n', output: '4\n1 1 1 2 2 3 3 4\n2\n' },
    { input: '3 3\n1 2\n2 3\n3 1\n', output: '1\n1 1 1\n1\n' },
  ],
  maxTest: 'n = m = 10^5, một vòng lớn n/2 đỉnh nối một đường dài',
};

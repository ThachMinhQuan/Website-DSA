import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'F10',
  slug: 'f10-set-map-multiset',
  title: 'Dùng set, map, multiset của thư viện',
  level: 1,
  time: 'O(q log q)',
  space: 'O(q)',
  prereq: ['F8', 'B6'],
  problemFile: 'KHOHANG',
  examples: [
    { input: '10\n1 5\n1 3\n1 5\n3 4\n4 5\n2 5\n2 5\n3 4\n4 5\n2 9\n', output: '5\n2\n-1\n0\n1 1\n' },
    { input: '3\n3 1\n4 1\n2 1\n', output: '-1\n0\n0 0\n' },
  ],
  maxTest: 'q = 5·10^4, nhiều khối lượng khác nhau',
};

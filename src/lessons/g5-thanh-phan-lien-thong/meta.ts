import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'G5',
  slug: 'g5-thanh-phan-lien-thong',
  title: 'Thành phần liên thông',
  level: 1,
  time: 'O(n + m)',
  space: 'O(n + m)',
  prereq: ['G2', 'G3'],
  problemFile: 'QUANDAO2',
  examples: [
    { input: '7 5\n1 2\n2 5\n3 6\n6 7\n7 3\n', output: '3\n3 3 1\n1 1 2 3 1 2 2\n' },
    { input: '4 0\n', output: '4\n1 1 1 1\n1 2 3 4\n' },
  ],
  maxTest: 'n = 2·10^5, m = 1,5·10^5 cạnh ngẫu nhiên',
};

import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'H18',
  slug: 'h18-mcmf',
  title: 'Luồng chi phí nhỏ nhất',
  level: 4,
  time: 'O(F · n · m) với F là số lượt tăng',
  space: 'O(n + m)',
  prereq: ['H15', 'G13'],
  problemFile: 'CHOHANG',
  examples: [
    { input: '5 7 6\n1 2 4 2\n1 3 3 5\n2 3 2 1\n2 4 2 6\n3 4 4 2\n3 5 2 7\n4 5 5 1\n', output: '6 49\n' },
    { input: '4 5 2\n1 2 1 1\n1 3 1 3\n2 3 1 1\n2 4 1 3\n3 4 1 1\n', output: '2 8\n' },
  ],
  maxTest: 'n = 100, m = 1000, K = 10^9: nhiều lớp, sức chở nhỏ nên cần rất nhiều đường tăng',
};

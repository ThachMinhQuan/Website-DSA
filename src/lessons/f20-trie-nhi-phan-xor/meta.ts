import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'F20',
  slug: 'f20-trie-nhi-phan-xor',
  title: 'Trie nhị phân: XOR lớn nhất',
  level: 3,
  time: 'O(q · 30)',
  space: 'O(q · 30)',
  prereq: ['F19'],
  problemFile: 'MAKHOA',
  examples: [
    { input: '6\n2 5\n1 3\n1 10\n2 5\n1 12\n2 9\n', output: '-1\n15\n10\n' },
    { input: '4\n1 6\n2 6\n1 6\n2 6\n', output: '0\n0\n' },
  ],
  maxTest: 'q = 10^5, x < 2^30 ngẫu nhiên',
};

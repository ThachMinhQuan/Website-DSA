import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'A9',
  slug: 'a9-luy-thua-nhanh',
  title: 'Lũy thừa nhanh theo modulo',
  level: 1,
  time: 'O(\\log b)',
  space: 'O(1)',
  prereq: ['A2', 'A12'],
  problemFile: 'LUYTHUA',
  examples: [
    { input: '3\n3 13 100\n2 10 1000\n5 0 7\n', output: '23\n24\n1\n' },
    { input: '2\n2 1000000000000000000 1000000007\n7 5 1\n', output: '719476260\n0\n' },
  ],
  maxTest: '200 000 truy vấn, b khoảng 10^18',
};

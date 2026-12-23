import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'A16',
  slug: 'a16-thang-du-trung-hoa',
  title: 'Định lý thặng dư Trung Hoa',
  level: 3,
  time: 'O(k \\log M)\\text{ mỗi hệ}',
  space: 'O(1)',
  prereq: ['A7', 'A8'],
  problemFile: 'CRT',
  examples: [
    { input: '3\n3\n2 3\n3 5\n2 7\n2\n1 4\n3 6\n2\n1 4\n2 6\n', output: '23\n9\n-1\n' },
    { input: '1\n2\n999999999 1000000000\n0 999999937\n', output: '126984118999999999\n' },
  ],
  maxTest: 'T = 10 000 hệ, mỗi hệ 10 phương trình, BCNN gần 10^18',
};

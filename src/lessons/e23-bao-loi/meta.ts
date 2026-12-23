import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'E23',
  slug: 'e23-bao-loi',
  title: 'Tối ưu bao lồi, cây Li Chao',
  level: 3,
  time: 'O(n)',
  space: 'O(n)',
  prereq: ['E22', 'B9'],
  problemFile: 'CHUYENHANG',
  examples: [
    { input: '5 20\n3 1 4 1 5\n', output: '126\n' },
    { input: '4 100\n1 1 1 1\n', output: '116\n' },
  ],
  maxTest: 'n = 2·10^5, C = 10^9, a_i ≤ 100',
};

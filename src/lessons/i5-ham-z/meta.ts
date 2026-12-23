import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'I5',
  slug: 'i5-ham-z',
  title: 'Hàm Z',
  level: 3,
  time: 'O(n)',
  space: 'O(n)',
  prereq: ['I4'],
  problemFile: 'LAPLAI',
  examples: [
    { input: 'aabxaab\n', output: '7 1 0 0 3 1 0\n5\n' },
    { input: 'aaaa\n', output: '4 3 2 1\n6\n' },
  ],
  maxTest: 'n = 2·10^5 gần toàn chữ a: tổng z cỡ 10^10',
};

import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'B14',
  slug: 'b14-gap-nhau-o-giua',
  title: 'Chia đôi tập (gặp nhau ở giữa)',
  level: 3,
  time: 'O(2^{n/2} \\cdot n)',
  space: 'O(2^{n/2})',
  prereq: ['B11', 'C3'],
  problemFile: 'CHIADOI',
  examples: [
    { input: '4 10\n3 5 6 2\n', output: '11\n' },
    { input: '6 20\n7 3 9 4 8 5\n', output: '40\n' },
  ],
  maxTest: 'n = 36, a_i tới 10^9',
};

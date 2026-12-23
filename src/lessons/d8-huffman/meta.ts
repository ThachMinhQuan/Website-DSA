import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'D8',
  slug: 'd8-huffman',
  title: 'Mã Huffman',
  level: 2,
  time: 'O(n \\log n)',
  space: 'O(n)',
  prereq: ['D5'],
  problemFile: 'HUFFMAN',
  examples: [
    { input: '6\n5 9 12 13 16 45\n', output: '224\n' },
    { input: '4\n1 1 1 1\n', output: '8\n' },
  ],
  maxTest: 'n = 10^5',
};

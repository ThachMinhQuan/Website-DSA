import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'F19',
  slug: 'f19-trie',
  title: 'Cây Trie',
  level: 2,
  time: 'O(tổng độ dài)',
  space: 'O(26 · tổng độ dài)',
  prereq: ['F7'],
  problemFile: 'GOIY',
  examples: [
    { input: '7\n1 bao\n1 ban\n1 bao\n2 ba\n3 bao\n2 bam\n3 b\n', output: '3\n2\n0\n0\n' },
    { input: '5\n1 an\n1 anh\n3 an\n2 an\n3 a\n', output: '1\n2\n0\n' },
  ],
  maxTest: 'q = 10^5, tổng độ dài ≈ 10^6, có từ dài 40 000',
};

import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'I8',
  slug: 'i8-aho-corasick',
  title: 'Aho-Corasick',
  level: 4,
  time: 'O(L + |T|)',
  space: 'O(L·σ)',
  prereq: ['I4'],
  problemFile: 'TUKHOA',
  examples: [
    { input: '4\ncon\non\ncua\nnc\nconconcua\n', output: '2\n2\n1\n2\n' },
    { input: '2\naa\na\naaa\n', output: '2\n3\n' },
  ],
  maxTest: '≈ 2000 từ khoá tổng dài 10^5 (có a^i b), văn bản 10^5 gần toàn chữ a',
};

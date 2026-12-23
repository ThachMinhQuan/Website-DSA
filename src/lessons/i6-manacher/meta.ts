import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'I6',
  slug: 'i6-manacher',
  title: 'Manacher',
  level: 3,
  time: 'O(n)',
  space: 'O(n)',
  prereq: ['I5'],
  problemFile: 'GUONG',
  examples: [
    { input: 'abaaba\n', output: '6 1\n11\n' },
    { input: 'abc\n', output: '1 1\n3\n' },
  ],
  maxTest: 'n = 10^5 toàn chữ a: 5·10^9 đoạn đối xứng',
};

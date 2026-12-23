import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'I4',
  slug: 'i4-kmp',
  title: 'KMP và hàm tiền tố',
  level: 2,
  time: 'O(n + m)',
  space: 'O(m)',
  prereq: ['I2'],
  problemFile: 'KHAUHIEU',
  examples: [
    { input: 'abababcabab\nabab\n', output: '0 0 1 2\n3\n1 3 8\n' },
    { input: 'aaaa\naab\n', output: '0 1 0\n0\n' },
  ],
  maxTest: 'T = a…a (10^5) + P, P = a…ab (10^5): lùi ở mọi ký tự, một lần xuất hiện cuối',
};

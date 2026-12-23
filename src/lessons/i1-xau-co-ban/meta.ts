import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'I1',
  slug: 'i1-xau-co-ban',
  title: 'Xử lý xâu cơ bản: tần suất, đối xứng, tách từ',
  level: 1,
  time: 'O(n)',
  space: 'O(n)',
  prereq: ['B5'],
  problemFile: 'SOTAY',
  examples: [
    { input: '  anna  ve  level kayak xe \n', output: '5\n3\na 4\n' },
    { input: 'hoc tin vui\n', output: '3\n0\ni 2\n' },
  ],
  maxTest: 'dòng dài 10^5 ký tự, có một từ đối xứng dài 4·10^4',
};

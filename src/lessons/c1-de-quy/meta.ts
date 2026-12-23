import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'C1',
  slug: 'c1-de-quy',
  title: 'Đệ quy: giai thừa, Fibonacci',
  level: 1,
  time: 'O(n)',
  space: 'O(n)',
  prereq: ['A1'],
  problemFile: 'DEQUY',
  examples: [
    { input: '5\n', output: '120\n5\n15\n' },
    { input: '70\n', output: '108669496\n190392490709135\n616123042340257\n' },
  ],
  maxTest: 'n = 70',
};

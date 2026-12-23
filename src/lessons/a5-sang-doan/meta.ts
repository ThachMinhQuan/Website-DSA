import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'A5',
  slug: 'a5-sang-doan',
  title: 'Sàng trên đoạn [L, R]',
  level: 2,
  time: 'O(\\sqrt R \\log \\log R + (R - L) \\log \\log R)',
  space: 'O(\\sqrt R + (R - L))',
  prereq: ['A4'],
  problemFile: 'SANGDOAN',
  examples: [
    { input: '10 30\n', output: '6\n' },
    { input: '1 10\n', output: '4\n' },
    { input: '999999999900 1000000000000\n', output: '4\n' },
  ],
  maxTest: 'L = 10^12 − 10^6, R = 10^12',
};

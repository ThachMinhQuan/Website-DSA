import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'E10',
  slug: 'e10-qhd-doan',
  title: 'Quy hoạch động trên đoạn: nhân dãy ma trận, gộp đá',
  level: 2,
  time: 'O(n^3)',
  space: 'O(n^2)',
  prereq: ['E1', 'B9'],
  problemFile: 'GOPDA',
  examples: [
    { input: '4\n3 2 2 3\n', output: '20\n' },
    { input: '1\n7\n', output: '0\n' },
  ],
  maxTest: 'n = 300, a_i = 10^6',
};

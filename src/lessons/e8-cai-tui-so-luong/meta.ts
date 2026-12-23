import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'E8',
  slug: 'e8-cai-tui-so-luong',
  title: 'Cái túi không giới hạn, có giới hạn số lượng',
  level: 2,
  time: 'O(W \\cdot \\sum \\log c_i)',
  space: 'O(W)',
  prereq: ['E7'],
  problemFile: 'TUISL',
  examples: [
    { input: '3 10\n3 4 2\n4 5 5\n2 3 1\n', output: '13\n' },
    { input: '2 7\n3 5 100\n2 3 100\n', output: '11\n' },
  ],
  maxTest: 'n = 50, W = 5000, c = 1000',
};

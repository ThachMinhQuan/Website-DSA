import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'E1',
  slug: 'e1-nho-hoa-lap-bang',
  title: 'Nhớ hóa và lập bảng',
  level: 1,
  time: 'O(n \\cdot k)',
  space: 'O(n)',
  prereq: ['C1'],
  problemFile: 'CAUTHANG',
  examples: [
    { input: '5 2\n1 2\n', output: '8\n' },
    { input: '7 3\n1 3 5\n', output: '12\n' },
  ],
  maxTest: 'n = 10^5, k = 10',
};

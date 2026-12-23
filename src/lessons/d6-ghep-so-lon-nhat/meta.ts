import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'D6',
  slug: 'd6-ghep-so-lon-nhat',
  title: 'Ghép số lớn nhất, lập luận đổi chỗ',
  level: 2,
  time: 'O(n \\log n \\cdot L)',
  space: 'O(n \\cdot L)',
  prereq: ['D1'],
  problemFile: 'GHEPSO',
  examples: [
    { input: '5\n3 30 34 5 9\n', output: '9534330\n' },
    { input: '3\n0 0 0\n', output: '0\n' },
  ],
  maxTest: 'n = 10^5',
};

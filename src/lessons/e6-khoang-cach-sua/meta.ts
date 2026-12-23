import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'E6',
  slug: 'e6-khoang-cach-sua',
  title: 'Khoảng cách chỉnh sửa xâu',
  level: 2,
  time: 'O(n \\cdot m)',
  space: 'O(n \\cdot m)',
  prereq: ['E5'],
  problemFile: 'SUAXAU',
  examples: [
    { input: 'kitten\nsitting\n', output: '3\n' },
    { input: 'abc\nabc\n', output: '0\n' },
  ],
  maxTest: 'n = m = 2000',
};

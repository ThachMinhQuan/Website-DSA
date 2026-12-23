import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'C3',
  slug: 'c3-sinh-nhi-phan',
  title: 'Sinh dãy nhị phân, sinh tập con',
  level: 1,
  time: 'O(n \\cdot F_{n+2})',
  space: 'O(n)',
  prereq: ['C1'],
  problemFile: 'NHIPHAN',
  examples: [
    { input: '3\n', output: '5\n000\n001\n010\n100\n101\n' },
    { input: '1\n', output: '2\n0\n1\n' },
  ],
  maxTest: 'n = 20 (17 711 dãy)',
};

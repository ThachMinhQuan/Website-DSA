import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'E14',
  slug: 'e14-qhd-chu-so',
  title: 'Quy hoạch động chữ số',
  level: 3,
  time: 'O(\\log_{10} B \\cdot K \\cdot 10)',
  space: 'O(K)',
  prereq: ['E1'],
  problemFile: 'CHUSO',
  examples: [
    { input: '10 30 5\n', output: '4\n' },
    { input: '1 100 1\n', output: '100\n' },
  ],
  maxTest: 'B = 10^18, K = 7',
};

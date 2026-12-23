import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'E20',
  slug: 'e20-xac-suat-ky-vong',
  title: 'Xác suất và kỳ vọng',
  level: 3,
  time: 'O(n + \\log MOD)',
  space: 'O(n + k)',
  prereq: ['E1', 'A9', 'A8'],
  problemFile: 'KYVONG',
  examples: [
    { input: '2 2\n', output: '500000005\n' },
    { input: '3 2\n', output: '250000004\n' },
  ],
  maxTest: 'n = 10^6, k = 100',
};

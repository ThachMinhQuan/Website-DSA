import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'A11',
  slug: 'a11-so-nguyen-lon',
  title: 'Số nguyên lớn: cộng, trừ, nhân, chia số nhỏ',
  level: 2,
  time: 'O(n)\\text{ cộng, trừ, chia số nhỏ; } O(n \\cdot m)\\text{ nhân}',
  space: 'O(n + m)',
  prereq: ['A2'],
  problemFile: 'SOLON',
  examples: [
    { input: '5\n999 + 1\n1000 - 1\n12 - 345\n123 * 45\n1234567890123456789 / 7\n', output: '1000\n999\n-333\n5535\n176366841446208112 5\n' },
    { input: '3\n0 * 98765\n55 - 55\n99999999999999999999 * 99999999999999999999\n', output: '0\n0\n9999999999999999999800000000000000000001\n' },
  ],
  maxTest: 'cộng, trừ hai số 2·10^5 chữ số; chia số 1,9·10^5 chữ số; nhân hai số 1000 chữ số',
};

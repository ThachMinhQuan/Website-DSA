import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'C11',
  slug: 'c11-karatsuba',
  title: 'Nhân nhanh Karatsuba',
  level: 3,
  time: 'O(n^{\\log_2 3}) \\approx O(n^{1.585})',
  space: 'O(n)',
  prereq: ['C10', 'A11'],
  problemFile: 'NHANLON',
  examples: [
    { input: '1234\n5678\n', output: '7006652\n' },
    { input: '0\n98765432109876543210\n', output: '0\n' },
  ],
  maxTest: 'hai số 10^4 chữ số',
};

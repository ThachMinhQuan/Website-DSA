import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'A6',
  slug: 'a6-phan-tich-thua-so',
  title: 'Phân tích thừa số nguyên tố, sàng ước nhỏ nhất',
  level: 1,
  time: 'O(N \\log \\log N)\\text{ để sàng, } O(\\log x)\\text{ mỗi lần phân tích}',
  space: 'O(N)',
  prereq: ['A4'],
  problemFile: 'PHANTICH',
  examples: [
    { input: '4\n60 97 1024 2\n', output: '2^2 * 3 * 5\n97\n2^10\n2\n' },
    { input: '2\n1000000 999999\n', output: '2^6 * 5^6\n3^3 * 7 * 11 * 13 * 37\n' },
  ],
  maxTest: 'q = 100 000 số, mỗi số ≤ 10^6',
};

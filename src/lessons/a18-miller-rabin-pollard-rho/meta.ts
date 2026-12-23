import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'A18',
  slug: 'a18-miller-rabin-pollard-rho',
  title: 'Miller-Rabin, Pollard rho',
  level: 4,
  time: 'O(\\log^3 n)\\text{ kiểm tra; khoảng } O(n^{1/4})\\text{ phép tính để tìm một ước}',
  space: 'O(\\log n)',
  prereq: ['A3', 'A7', 'A9'],
  problemFile: 'PHANTICHLON',
  examples: [
    { input: '5\n1\n97\n8051\n1000000007\n600851475143\n', output: '1\n97\n83 * 97\n1000000007\n71 * 839 * 1471 * 6857\n' },
    { input: '3\n999999999999999989\n1000000000000000000\n999999866000004473\n', output: '999999999999999989\n2^18 * 5^18\n999999929 * 999999937\n' },
  ],
  maxTest: '8 tích của hai số nguyên tố gần 10^9, một số nguyên tố gần 10^18 và 2^59',
};

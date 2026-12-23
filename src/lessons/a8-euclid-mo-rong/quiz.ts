import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Nghịch đảo của 7 theo modulo 10 là bao nhiêu?',
    options: ['3', '7', '9', 'Không tồn tại'],
    answer: 0,
    explain: '7·3 = 21 ≡ 1 (mod 10).',
  },
  {
    q: 'Số a nào KHÔNG có nghịch đảo theo modulo 12?',
    options: ['5', '7', '9', '11'],
    answer: 2,
    explain: 'gcd(9, 12) = 3 ≠ 1. Các số còn lại nguyên tố cùng nhau với 12.',
  },
  {
    q: 'Tầng dưới trả về x1 = 2, y1 = −3 cho (b, a mod b). Tầng hiện tại có a = 17, b = 5. x, y của tầng này là gì?',
    options: ['x = −3, y = 11', 'x = 2, y = −3', 'x = −3, y = 2', 'x = 11, y = −3'],
    answer: 0,
    explain: 'x = y1 = −3, y = x1 − (17/5)·y1 = 2 − 3·(−3) = 11. Kiểm tra: 17·(−3) + 5·11 = 4 = 5·2 + 2·(−3).',
  },
  {
    q: 'extGcd(10, 17) cho x = −5, y = 3 (vì 10·(−5) + 17·3 = 1). Hàm inverse(10, 17) in ra gì?',
    options: ['−5', '3', '5', '12'],
    answer: 3,
    explain: '(−5 mod 17 + 17) mod 17 = 12. Kiểm tra: 10·12 = 120 = 7·17 + 1.',
  },
];

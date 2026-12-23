import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'n = 561 = 3 · 11 · 17 là số Carmichael: a^560 ≡ 1 (mod 561) với mọi a nguyên tố cùng nhau với 561. Kiểm tra Fermat với cơ số 2 kết luận gì, Miller-Rabin với cơ số 2 kết luận gì?',
    options: ['Fermat: "có thể nguyên tố"; Miller-Rabin: hợp số', 'Cả hai đều nói hợp số', 'Cả hai đều nói "có thể nguyên tố"', 'Fermat: hợp số; Miller-Rabin: "có thể nguyên tố"'],
    answer: 0,
    explain: '560 = 2^4 · 35. Dãy 2^35, 2^70, 2^140, 2^280 theo modulo 561 là 263, 166, 67, 1: gặp 1 mà không gặp 560 trước đó, nên 2 là nhân chứng. Fermat chỉ nhìn 2^560 = 1 nên bị lừa.',
  },
  {
    q: 'n = 97, n − 1 = 96. Miller-Rabin tách 96 = 2^s · d với d lẻ. s và d bằng bao nhiêu?',
    options: ['s = 5, d = 3', 's = 4, d = 6', 's = 1, d = 48', 's = 6, d = 1'],
    answer: 0,
    explain: '96 = 32 · 3 = 2^5 · 3, và d = 3 lẻ.',
  },
  {
    q: 'Vì sao trong Pollard rho, tính gcd(|x − y|, n) lại lộ ra được ước p mà thuật toán không hề biết?',
    options: [
      'Khi x ≡ y (mod p) thì p chia hết x − y, cũng chia hết n, nên p chia hết gcd',
      'Vì gcd luôn là số nguyên tố',
      'Vì x − y luôn nhỏ hơn p',
      'Vì f(v) = v² + c luôn chia hết cho p',
    ],
    answer: 0,
    explain: 'Dãy theo modulo p lặp lại sớm (sau khoảng √p bước), khi đó x ≡ y (mod p) nhưng thường x ≠ y (mod n). gcd(x − y, n) là bội của p và nhỏ hơn n.',
  },
  {
    q: 'n ≤ 10^18 là tích của hai số nguyên tố gần 10^9. Thử chia tới √n và Pollard rho cần khoảng bao nhiêu bước?',
    options: ['Thử chia khoảng 10^9; Pollard rho khoảng 3·10^4', 'Cả hai khoảng 10^9', 'Thử chia khoảng 10^6; Pollard rho khoảng 10^3', 'Cả hai khoảng 3·10^4'],
    answer: 0,
    explain: 'Thử chia phải đi tới ước nhỏ hơn p ≈ 10^9. Rho cần khoảng √p ≈ 3·10^4 bước, mỗi bước một gcd và vài phép nhân modulo.',
  },
];

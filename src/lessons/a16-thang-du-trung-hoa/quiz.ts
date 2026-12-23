import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Nghiệm nhỏ nhất không âm của x ≡ 2 (mod 3), x ≡ 3 (mod 4) là bao nhiêu?',
    options: ['11', '7', '5', '23'],
    answer: 0,
    explain: 'Các số ≡ 3 (mod 4): 3, 7, 11, … Số đầu tiên chia 3 dư 2 là 11. Mọi nghiệm: 11 + 12j.',
  },
  {
    q: 'Hệ x ≡ 1 (mod 6), x ≡ 4 (mod 10) có nghiệm không?',
    options: ['Không, vì 4 − 1 = 3 không chia hết cho gcd(6, 10) = 2', 'Có, vì 6 và 10 đều chẵn', 'Có, nghiệm là 34', 'Không, vì 6 và 10 không nguyên tố cùng nhau'],
    answer: 0,
    explain: 'x ≡ 1 (mod 6) cho x lẻ, x ≡ 4 (mod 10) cho x chẵn: mâu thuẫn. Tổng quát: có nghiệm khi và chỉ khi gcd chia hết hiệu hai số dư.',
  },
  {
    q: 'Gộp x ≡ 3 (mod 8) với x ≡ 7 (mod 12) (có nghiệm). Modulo của phương trình mới là bao nhiêu?',
    options: ['24', '96', '4', '20'],
    answer: 0,
    explain: 'Modulo mới là BCNN(8, 12) = 24, không phải tích 96. Nghiệm: x ≡ 19 (mod 24).',
  },
  {
    q: 'Vì sao trong C++ cần __int128 khi tính x = R + M·t?',
    options: [
      'M có thể gần 10^18 và t gần 10^9, tích tới 10^27',
      'Vì t có thể âm',
      'Vì R có thể lớn hơn M',
      'Không cần, long long đủ',
    ],
    answer: 0,
    explain: 'Kết quả cuối cùng (sau khi lấy dư) nhỏ hơn BCNN ≤ 10^18, nhưng giá trị trung gian M·t thì không.',
  },
];

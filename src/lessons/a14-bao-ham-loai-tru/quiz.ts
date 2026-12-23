import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Trong 1..60, có bao nhiêu số chia hết cho 4 hoặc 6?',
    options: ['20', '25', '15', '10'],
    answer: 0,
    explain: '⌊60/4⌋ + ⌊60/6⌋ − ⌊60/12⌋ = 15 + 10 − 5 = 20. Giao là bội của BCNN(4, 6) = 12, không phải 24.',
  },
  {
    q: 'Với k = 4 tập, số hạng ứng với giao của cả 4 tập mang dấu gì?',
    options: ['Trừ', 'Cộng', 'Tùy giá trị các tập', 'Không có số hạng đó'],
    answer: 0,
    explain: 'Dấu là (−1)^(|S| + 1): |S| = 4 chẵn nên trừ.',
  },
  {
    q: 'Có bao nhiêu số trong 1..100 không chia hết cho 2, 3 và 5?',
    options: ['26', '74', '20', '33'],
    answer: 0,
    explain: 'Có 74 số chia hết cho ít nhất một trong ba số (ví dụ 1 của đề). Phần bù: 100 − 74 = 26.',
  },
  {
    q: 'k = 20 số. Duyệt mọi tập con, mỗi tập tính BCNN trong O(k). Tổng số bước cỡ bao nhiêu?',
    options: ['2·10^7', '400', '2^20 · 2^20', '20!'],
    answer: 0,
    explain: '2^20 ≈ 10^6 tập, mỗi tập 20 bước: khoảng 2·10^7 (thêm chi phí gcd). Vẫn chạy được trong 1 giây với C++.',
  },
];

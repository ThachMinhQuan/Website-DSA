import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Đoạn code: for (i = 0; i < n; i++) for (j = 0; j < n; j += 2) s++; có độ phức tạp thời gian là gì?',
    options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(2ⁿ)'],
    answer: 2,
    explain: 'Vòng trong chạy n/2 lần, vòng ngoài n lần: tổng n²/2. O lớn bỏ hằng số 1/2 nên là O(n²).',
  },
  {
    q: 'Đoạn code: for (i = 1; i < n; i *= 2) s++; chạy bao nhiêu lần, xấp xỉ?',
    options: ['n lần', 'n/2 lần', 'log₂ n lần', '√n lần'],
    answer: 2,
    explain: 'i lần lượt là 1, 2, 4, 8, …: sau k lần i = 2^k. Vòng dừng khi 2^k ≥ n, tức k ≈ log₂ n.',
  },
  {
    q: 'Đề cho n ≤ 2·10^5, giới hạn 1 giây. Thuật toán nào có khả năng chạy kịp bằng C++?',
    options: ['O(n²)', 'O(n² log n)', 'O(n log n)', 'O(2ⁿ)'],
    answer: 2,
    explain: 'n log n ≈ 3,6·10^6 phép tính, rất nhanh. n² = 4·10^10, gấp hàng trăm lần khả năng của máy trong 1 giây.',
  },
  {
    q: 'Thuật toán A tốn 100n phép tính, thuật toán B tốn n² phép tính. Phát biểu nào đúng?',
    options: [
      'A luôn nhanh hơn B',
      'B nhanh hơn khi n < 100, A nhanh hơn khi n > 100',
      'Hai thuật toán cùng độ phức tạp',
      'B luôn nhanh hơn A vì không có hằng số',
    ],
    answer: 1,
    explain: 'n² < 100n khi n < 100. O lớn chỉ nói về n đủ lớn: khi n vượt 100, O(n) thắng và cách biệt ngày càng xa.',
  },
];

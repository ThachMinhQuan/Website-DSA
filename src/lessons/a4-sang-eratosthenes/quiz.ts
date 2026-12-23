import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Sàng đến n = 100. Vòng ngoài thực sự gạch bội cho những i nào?',
    options: ['2, 3, 5, 7', 'Mọi i từ 2 đến 10', 'Mọi số nguyên tố đến 50', '2, 3, 5, 7, 11'],
    answer: 0,
    explain: 'Vòng ngoài chạy i đến 10 vì 10·10 = 100. Trong đó chỉ các i chưa bị gạch (2, 3, 5, 7) mới gạch bội. 11·11 = 121 > 100.',
  },
  {
    q: 'Khi gạch bội của i = 7, vì sao bắt đầu từ 49 mà không từ 14?',
    options: [
      'Vì 14, 21, 28, 35, 42 không phải bội của 7',
      'Vì 14, 21, 28, 35, 42 đã bị gạch bởi 2, 3 hoặc 5',
      'Để tiết kiệm bộ nhớ',
      'Vì 49 là số nguyên tố',
    ],
    answer: 1,
    explain: '7·k với k < 7 có ước nguyên tố nhỏ hơn 7 (là ước của k), nên đã bị gạch ở lượt của ước đó.',
  },
  {
    q: 'Độ phức tạp thời gian của sàng Eratosthenes đến n là gì?',
    options: ['O(n²)', 'O(n√n)', 'O(n log log n)', 'O(log n)'],
    answer: 2,
    explain: 'Tổng số lần gạch là n/2 + n/3 + n/5 + n/7 + … (theo các số nguyên tố) ≈ n · ln ln n. Trên thực tế gần như tuyến tính.',
  },
  {
    q: 'Đề cho 10^5 truy vấn, mỗi truy vấn hỏi x ≤ 10^7 có nguyên tố không. Cách nào hợp lý nhất?',
    options: ['Thử chia đến √x cho mỗi truy vấn', 'Sàng một lần đến 10^7 rồi tra bảng', 'Sàng lại cho mỗi truy vấn', 'Kiểm tra x lẻ là đủ'],
    answer: 1,
    explain: 'Thử chia: 10^5 · 1 600 ≈ 1,6·10^8 phép chia, chậm. Sàng một lần khoảng 2,5·10^7 phép tính, sau đó mỗi truy vấn O(1).',
  },
];

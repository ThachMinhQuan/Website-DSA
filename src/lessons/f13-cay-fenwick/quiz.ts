import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'bit[12] giữ tổng của đoạn nào?',
    options: ['a[9..12]', 'a[1..12]', 'a[11..12]', 'a[12..15]'],
    answer: 0,
    explain: '12 = 1100₂, lowbit = 4. Đoạn dài 4 kết thúc ở 12: 9..12.',
  },
  {
    q: 'n = 16, cộng vào a[5]. Những ô bit nào thay đổi?',
    options: ['5, 6, 8, 16', '5, 6, 7, 8', '5, 4, 0', '5, 10, 20'],
    answer: 0,
    explain: '5 + 1 = 6, 6 + 2 = 8, 8 + 8 = 16. Đó là các ô có đoạn chứa 5.',
  },
  {
    q: 'prefix(13) cộng những ô nào?',
    options: ['bit[13], bit[12], bit[8]', 'bit[13], bit[14], bit[16]', 'bit[1..13]', 'bit[13], bit[12]'],
    answer: 0,
    explain: '13 = 1101₂: tắt dần bit 1 thấp nhất được 12 = 1100₂ rồi 8 = 1000₂. Các đoạn 13..13, 9..12, 1..8 nối thành 1..13.',
  },
  {
    q: 'Fenwick hơn mảng cộng dồn ở điểm nào?',
    options: ['Cập nhật một ô O(log n) thay vì O(n)', 'Hỏi tổng O(1)', 'Ít bộ nhớ hơn', 'Hỏi được min trên đoạn'],
    answer: 0,
    explain: 'Mảng cộng dồn hỏi O(1) nhưng sửa một ô phải sửa O(n) tiền tố. Fenwick cân bằng: cả hai O(log n).',
  },
];

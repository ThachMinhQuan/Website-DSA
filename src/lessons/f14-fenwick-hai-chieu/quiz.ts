import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'bit[6][4] giữ tổng của vùng nào?',
    options: ['Hàng 5..6, cột 1..4', 'Hàng 1..6, cột 1..4', 'Hàng 6, cột 4', 'Hàng 5..6, cột 3..4'],
    answer: 0,
    explain: 'lowbit(6) = 2 nên hàng 5..6; lowbit(4) = 4 nên cột 1..4.',
  },
  {
    q: 'Lưới 512 × 512, cộng vào một ô. Nhiều nhất bao nhiêu ô bit thay đổi?',
    options: ['100 (10 × 10)', '20', '512', '262144'],
    answer: 0,
    explain: 'Mỗi chiều đi tối đa log2 512 + 1 = 10 bước, hai vòng lồng nhau: 10 × 10.',
  },
  {
    q: 'Tổng hình chữ nhật (x1,y1)..(x2,y2) bằng P(x2,y2) − P(x1−1,y2) − P(x2,y1−1) + ?',
    options: ['P(x1−1, y1−1)', 'P(x1, y1)', 'P(x2, y2)', '0'],
    answer: 0,
    explain: 'Góc (1,1)..(x1−1,y1−1) bị trừ hai lần, cộng lại một lần.',
  },
  {
    q: 'Lưới 10^5 × 10^5 nhưng chỉ 10^5 thao tác. Fenwick 2D thường có dùng được không?',
    options: ['Không: mảng 10^10 ô quá lớn; cần nén toạ độ hoặc xử lý ngoại tuyến', 'Có, vừa đủ bộ nhớ', 'Có nếu dùng int', 'Có nếu dùng map'],
    answer: 0,
    explain: 'Bộ nhớ O(n·m) là giới hạn chính của Fenwick 2D. Khi lưới lớn mà điểm thưa, dùng cây phân đoạn động (F24) hoặc chia để trị ngoại tuyến.',
  },
];

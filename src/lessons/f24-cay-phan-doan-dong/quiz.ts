import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Miền [1, 10^9], q lần cộng điểm. Số nút tối đa khoảng bao nhiêu?',
    options: ['q · 30', '2 · 10^9', 'q', '10^9 / q'],
    answer: 0,
    explain: 'Mỗi lần cộng tạo tối đa một nút mỗi tầng, cây cao ⌈log₂ 10^9⌉ = 30 tầng.',
  },
  {
    q: 'Khi đi tìm tiền tố mà gặp con chưa tồn tại, đúng là gì?',
    options: ['Phần đó có tổng 0, dừng lại được', 'Phải tạo nút mới rồi đi tiếp', 'Báo lỗi', 'Quay lại gốc'],
    answer: 0,
    explain: 'Nút chỉ được tạo khi có điểm rơi vào; chưa có nút nghĩa là chưa có điểm nào. Câu hỏi không bao giờ tạo nút.',
  },
  {
    q: 'Nếu đọc trước được toàn bộ thao tác, cách nào cũng đạt O(q log q)?',
    options: ['Nén toạ độ các vị trí được cộng rồi dùng Fenwick hoặc cây phân đoạn thường', 'Không cách nào', 'Mảng 10^9 phần tử', 'Sắp xếp các câu hỏi theo r'],
    answer: 0,
    explain: 'Chỉ có nhiều nhất q vị trí khác nhau. Cấp phát động cần thiết khi phải trả lời ngay (online) hoặc khi nén không tiện.',
  },
  {
    q: 'Cây phân đoạn hai chiều (cây của cây) trên lưới n × n trả lời tổng hình chữ nhật trong thời gian nào?',
    options: ['O(log² n)', 'O(log n)', 'O(n)', 'O(n log n)'],
    answer: 0,
    explain: 'O(log n) nút theo hàng, mỗi nút là một cây theo cột tốn O(log n).',
  },
];

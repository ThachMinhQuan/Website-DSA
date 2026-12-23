import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'M = 7. Các khóa 3, 10, 24, 5 nằm ở những ô nào?',
    options: ['3, 3, 3, 5', '3, 0, 3, 5', '3, 3, 0, 5', '0, 1, 3, 5'],
    answer: 0,
    explain: '3 mod 7 = 3, 10 mod 7 = 3, 24 mod 7 = 3, 5 mod 7 = 5. Ba khóa đầu va chạm ở ô 3.',
  },
  {
    q: 'Vì sao bảng băm "O(1) trung bình" chứ không phải O(1) luôn luôn?',
    options: [
      'Nếu nhiều khóa rơi vào cùng ô, chuỗi dài ra và phải dò lâu',
      'Vì phép chia lấy dư chậm',
      'Vì phải sắp xếp chuỗi',
      'Vì M thay đổi theo thời gian',
    ],
    answer: 0,
    explain: 'Ca xấu nhất mọi khóa cùng ô (thử M = 1 trong mô phỏng): mỗi thao tác O(q). Trung bình khi khóa phân bố đều: chuỗi dài q / M.',
  },
  {
    q: 'Đề cho khóa toàn là bội của 1000, dùng M = 1000. Chuyện gì xảy ra?',
    options: ['Mọi khóa vào ô 0, bảng băm thành một danh sách dài', 'Không sao, vẫn đều', 'Bị lỗi chia cho 0', 'Chỉ chậm khi xóa'],
    answer: 0,
    explain: 'x mod 1000 = 0 với mọi x. Vì vậy M nên là số nguyên tố, không trùng ước chung với "nhịp" của dữ liệu.',
  },
  {
    q: 'Ngoài thi, nên dùng gì thay cho bảng băm tự viết?',
    options: [
      'unordered_set / unordered_map (C++), set / dict (Python)',
      'vector rồi tìm tuyến tính',
      'Mảng đánh dấu cỡ 10^9',
      'Luôn tự viết để nhanh hơn',
    ],
    answer: 0,
    explain: 'Thư viện chuẩn dùng đúng ý tưởng này và tự tăng M khi đầy. Tự viết giúp hiểu cơ chế và khi cần băm kiểu riêng (cặp số, xâu).',
  },
];

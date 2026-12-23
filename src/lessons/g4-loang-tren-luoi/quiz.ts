import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'So với nối 4 hướng, số đảo khi nối 8 hướng thì sao?',
    options: ['Không nhiều hơn', 'Luôn ít hơn', 'Luôn nhiều hơn', 'Không so sánh được'],
    answer: 0,
    explain: 'Nối 8 hướng có thêm quan hệ hàng xóm nên chỉ có thể gộp đảo, không tách đảo. Có thể bằng nhau (ví dụ khi không có ô chạm góc).',
  },
  {
    q: 'Vì sao bọc lưới bằng một viền nước?',
    options: ['Để hàng xóm của ô biên không bao giờ ra ngoài mảng, khỏi kiểm tra chỉ số', 'Để đếm thêm một đảo', 'Để BFS nhanh gấp đôi', 'Để dùng được DFS'],
    answer: 0,
    explain: 'Ô viền là nước nên không bao giờ được loang tới; vòng lặp không cần điều kiện 0 ≤ i < r.',
  },
  {
    q: 'Lưới 700 × 700 toàn đất. Với DFS đệ quy, điều gì có thể xảy ra?',
    options: ['Đệ quy sâu tới 490 000 tầng, tràn ngăn xếp', 'Chạy chậm hơn BFS rất nhiều lần', 'Ra kết quả sai số đảo', 'Không có vấn đề gì'],
    answer: 0,
    explain: 'Số ô một đảo có thể rất lớn; BFS bằng hàng đợi (hoặc DFS bằng ngăn xếp tự quản) an toàn hơn.',
  },
  {
    q: 'Ô (i, j) trải phẳng thành chỉ số i·W + j với W = c + 2. Ô ngay bên dưới có chỉ số?',
    options: ['i·W + j + W', 'i·W + j + 1', 'i·W + j + c', '(i + 1)·c + j'],
    answer: 0,
    explain: 'Xuống một hàng là cộng đúng độ rộng một hàng đã tính cả viền, W.',
  },
];

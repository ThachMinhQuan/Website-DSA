import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Vì sao mỗi lượt phải dùng SPFA/Bellman-Ford thay vì Dijkstra thường?',
    options: ['Cạnh ngược trên đồ thị dư có cước âm (−w)', 'Vì đồ thị có chu trình', 'Vì Dijkstra không tìm được đường', 'Vì cước có thể bằng 0'],
    answer: 0,
    explain: 'Muốn dùng Dijkstra phải thêm thế vị (potential) để mọi cước rút gọn không âm.',
  },
  {
    q: 'Đồ thị dư có chu trình cước âm không, nếu luôn tăng theo đường rẻ nhất?',
    options: ['Không: tính chất này được giữ sau mỗi lượt, nên Bellman-Ford luôn chạy được', 'Có, phải phát hiện và bỏ', 'Có nhưng không ảnh hưởng', 'Tuỳ dữ liệu'],
    answer: 0,
    explain: 'Ban đầu không có cạnh dư âm nào tạo chu trình (mọi cước ≥ 0); tăng theo đường rẻ nhất không tạo ra chu trình âm mới.',
  },
  {
    q: 'Ví dụ 2: đường đầu tiên 1→2→3→4 (cước 3). Lượt hai đi 1→3⇠2→4 có cước bao nhiêu mỗi tấn?',
    options: ['3 + (−1) + 3 = 5', '3 + 1 + 3 = 7', '6', '3'],
    answer: 0,
    explain: 'Bớt tấn hàng trên tuyến 2→3 được trả lại 1. Tổng 3 + 5 = 8 bằng chở 1→2→4 (4) và 1→3→4 (4).',
  },
  {
    q: 'Khi nào thuật toán dừng?',
    options: ['Đã chở đủ K tấn, hoặc không còn đường từ 1 tới n trên đồ thị dư', 'Khi cước đường rẻ nhất tăng', 'Sau n lượt', 'Khi gặp cạnh cước 0'],
    answer: 0,
    explain: 'Kết quả là min(K, luồng cực đại) tấn với tổng cước nhỏ nhất cho lượng đó.',
  },
];

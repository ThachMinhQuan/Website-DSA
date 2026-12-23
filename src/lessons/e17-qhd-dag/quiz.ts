import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Vì sao phải xét đỉnh theo thứ tự tô pô?',
    options: ['Khi xét u, mọi đường vào u đã được tính xong', 'Để tìm đường ngắn nhất', 'Vì đồ thị có chu trình', 'Để giảm bộ nhớ'],
    answer: 0,
    explain: 'Trong thứ tự tô pô, mọi cạnh đi từ đỉnh trước sang đỉnh sau.',
  },
  {
    q: 'dist[v] = 7, cnt[v] = 2. Xét cạnh u → v với dist[u] + w = 9, cnt[u] = 3. Sau cập nhật?',
    options: ['dist = 9, cnt = 3', 'dist = 9, cnt = 5', 'dist = 7, cnt = 5', 'dist = 9, cnt = 6'],
    answer: 0,
    explain: 'Đường mới dài hơn nên các đường cũ không còn là dài nhất.',
  },
  {
    q: 'Đường dài nhất trên đồ thị có chu trình (dương) thì sao?',
    options: ['Có thể dài vô hạn, bài toán tổng quát rất khó', 'Vẫn làm như trên', 'Dùng BFS', 'Dùng Dijkstra'],
    answer: 0,
    explain: 'Đường đi đơn dài nhất trên đồ thị tổng quát là bài NP-khó. DAG là trường hợp dễ.',
  },
  {
    q: 'Kahn phát hiện chu trình bằng cách nào?',
    options: ['Số đỉnh lấy ra ít hơn n', 'Hàng đợi rỗng ngay từ đầu', 'Có cạnh trọng số âm', 'Có đỉnh bậc vào 0'],
    answer: 0,
    explain: 'Các đỉnh trên chu trình không bao giờ có bậc vào về 0.',
  },
];

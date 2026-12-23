import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Vì sao Bellman-Ford chỉ cần n − 1 vòng (khi không có chu trình âm)?',
    options: ['Đường đi ngắn nhất là đường đơn, có tối đa n − 1 cạnh; sau vòng k đã đúng với mọi đường ≤ k cạnh', 'Vì đồ thị có n − 1 cạnh', 'Vì mỗi vòng chốt một đỉnh như Dijkstra', 'Đó là quy ước, không có lý do'],
    answer: 0,
    explain: 'Quy nạp theo số cạnh: đường ngắn nhất k cạnh có cạnh cuối được giãn ở vòng k (hoặc sớm hơn).',
  },
  {
    q: 'Cạnh trọng số âm làm Dijkstra sai vì…',
    options: ['đỉnh đã chốt vẫn có thể có đường rẻ hơn đi vòng qua cạnh âm', 'Dijkstra không đọc được số âm', 'heap không chứa số âm', 'Dijkstra luôn lặp vô hạn'],
    answer: 0,
    explain: 'Dijkstra giả định đi thêm cạnh không làm đường rẻ đi. Bellman-Ford không giả định điều đó.',
  },
  {
    q: 'Có chu trình âm trong đồ thị nhưng không đi tới được từ s. Kết quả tại các đỉnh tới được từ s?',
    options: ['Vẫn đúng, chu trình đó không ảnh hưởng', 'Tất cả −INF', 'Bellman-Ford lặp vô hạn', 'Tất cả INF'],
    answer: 0,
    explain: 'Các đỉnh của chu trình có dist = ∞ nên không cạnh nào của nó được giãn.',
  },
  {
    q: 'SPFA cải tiến Bellman-Ford thế nào?',
    options: ['Chỉ giãn cạnh ra từ các đỉnh vừa giảm dist (dùng hàng đợi); thường nhanh hơn nhiều nhưng xấu nhất vẫn O(n · m)', 'Giảm xấu nhất xuống O(m log n)', 'Dùng heap như Dijkstra', 'Bỏ được cạnh âm'],
    answer: 0,
    explain: 'Phát hiện chu trình âm trong SPFA: đếm số lần một đỉnh vào hàng đợi (hoặc số cạnh của đường), ≥ n là có chu trình âm.',
  },
];

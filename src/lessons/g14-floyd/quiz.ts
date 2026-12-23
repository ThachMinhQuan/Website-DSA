import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Trong Floyd-Warshall, vòng lặp nào phải nằm ngoài cùng?',
    options: ['k (đỉnh trung gian)', 'i', 'j', 'Thứ tự nào cũng được'],
    answer: 0,
    explain: 'Bất biến "sau bước k, d[i][j] tốt nhất qua trung gian 1..k" chỉ đúng khi k ở ngoài. Đặt k vào trong thì d[i][k] có thể chưa xong khi được dùng.',
  },
  {
    q: 'Làm sao phát hiện chu trình âm bằng Floyd-Warshall?',
    options: ['Sau khi chạy, có d[i][i] < 0', 'Có cạnh âm', 'Có ô bằng ∞', 'Bảng không đối xứng'],
    answer: 0,
    explain: 'd[i][i] < 0 nghĩa là có đường từ i về i với tổng âm.',
  },
  {
    q: 'Bao đóng bắc cầu (ai tới được ai) dùng phép gì thay cho min/cộng?',
    options: ['reach[i][j] |= reach[i][k] && reach[k][j]', 'reach[i][j] = reach[i][k] + reach[k][j]', 'reach[i][j] = max(reach[i][k], reach[k][j])', 'Không làm được bằng Floyd'],
    answer: 0,
    explain: 'Cùng khung ba vòng lặp, thay số bằng đúng/sai. Dùng bitset theo hàng thì nhanh gấp 64 lần.',
  },
  {
    q: 'n = 500, cần khoảng cách mọi cặp, đồ thị thưa m = 2000, trọng số dương. Nên dùng gì?',
    options: ['Floyd O(n³) ≈ 1.25·10⁸ vẫn ổn; hoặc n lần Dijkstra O(n · m log n) nhanh hơn', 'Chỉ được dùng Floyd', 'Bellman-Ford từ mỗi đỉnh', 'BFS'],
    answer: 0,
    explain: 'Floyd đơn giản và đủ nhanh với n ≤ 500. Đồ thị thưa và lớn hơn thì chạy Dijkstra từ mỗi đỉnh.',
  },
];

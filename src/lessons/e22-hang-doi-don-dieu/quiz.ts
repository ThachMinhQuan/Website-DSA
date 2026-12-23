import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Deque đang là ô 2(9), 5(4), 6(1) (dp trong ngoặc). Thêm ô 7 có dp = 5. Deque mới?',
    options: ['2(9), 7(5)', '2(9), 5(4), 6(1), 7(5)', '7(5)', '5(4), 6(1), 7(5)'],
    answer: 0,
    explain: 'Bỏ từ cuối các ô có dp ≤ 5: ô 6 rồi ô 5. Ô 2 có 9 > 5 nên dừng.',
  },
  {
    q: 'Vì sao tổng thời gian là O(n) dù có vòng while lồng trong for?',
    options: ['Mỗi chỉ số vào deque đúng một lần và ra nhiều nhất một lần', 'Vòng while chạy tối đa k lần', 'Deque luôn có ≤ 2 phần tử', 'Vì k nhỏ'],
    answer: 0,
    explain: 'Tổng số lần pop không vượt số lần push, tức n. Đây là phân tích khấu hao.',
  },
  {
    q: 'Với k = n, kỹ thuật này tương đương với?',
    options: ['Giữ max tiền tố, deque không bao giờ bỏ ở đầu', 'Không chạy được', 'Phải dùng Fenwick', 'O(n²)'],
    answer: 0,
    explain: 'Cửa sổ chứa toàn bộ phần trước, không ai hết hạn; đầu deque là max tiền tố.',
  },
  {
    q: 'Công thức nào KHÔNG tối ưu được bằng hàng đợi đơn điệu?',
    options: ['dp[i] = max dp[j] với a[j] < a[i]', 'dp[i] = a[i] + max dp[i−k..i−1]', 'dp[i] = min dp[j] với i − k ≤ j < i', 'dp[i] = c[i] + max (dp[j] − j) với j ∈ [i − k, i − 1]'],
    answer: 0,
    explain: 'Điều kiện theo giá trị a[j] không tạo cửa sổ trượt theo chỉ số; dùng Fenwick (bài E21).',
  },
];

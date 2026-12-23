import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Ô (i, j) có a = 4, ô trên dp = 7, ô trái dp = 10. dp ô (i, j) = ?',
    options: ['14', '11', '21', '10'],
    answer: 0,
    explain: '4 + max(7, 10) = 14.',
  },
  {
    q: 'Vì sao phải lấp bảng theo từng hàng từ trái sang phải (hoặc từng cột từ trên xuống)?',
    options: ['Để ô trên và ô trái đã được tính trước khi cần', 'Để in đẹp', 'Để tiết kiệm bộ nhớ', 'Thứ tự nào cũng được'],
    answer: 0,
    explain: 'dp[i][j] phụ thuộc dp[i−1][j] và dp[i][j−1].',
  },
  {
    q: 'Đi tham lam "luôn bước sang ô kề lớn hơn" có cho tổng lớn nhất không?',
    options: ['Không: một ô nhỏ trước mắt có thể dẫn tới hàng toàn số lớn', 'Có, luôn đúng', 'Đúng khi mọi số dương', 'Đúng khi lưới vuông'],
    answer: 0,
    explain: 'Bộ "Bẫy tham lam": từ ô đầu, sang phải được 5 nhưng xuống mới tới hàng 9 9 9 9.',
  },
  {
    q: 'Có bao nhiêu đường đi khác nhau trên lưới m × n (chỉ phải/xuống)?',
    options: ['C(m + n − 2, m − 1)', 'm · n', '2^(m+n)', 'm + n'],
    answer: 0,
    explain: 'Chọn vị trí của m − 1 bước xuống trong m + n − 2 bước. Rất nhiều, nên không thể thử hết.',
  },
];

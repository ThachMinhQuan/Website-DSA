import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'tails = [1, 4, 9], x = 5. Sau bước này tails là gì?',
    options: ['[1, 4, 5]', '[1, 4, 9, 5]', '[1, 5, 9]', '[1, 4, 5, 9]'],
    answer: 0,
    explain: 'Vị trí đầu tiên có tails[k] ≥ 5 là k = 2 (giá trị 9): thay bằng 5.',
  },
  {
    q: 'Với dãy tăng NGẶT, dùng lower_bound hay upper_bound?',
    options: ['lower_bound (≥ x)', 'upper_bound (> x)', 'Cái nào cũng được', 'binary_search'],
    answer: 0,
    explain: 'Hai số bằng nhau không được nối. upper_bound sẽ cho dãy không giảm.',
  },
  {
    q: 'Sau khi chạy xong, mảng tails có phải là một dãy con tăng dài nhất không?',
    options: ['Không nhất thiết; chỉ độ dài của nó là đúng', 'Luôn đúng', 'Đúng khi dãy không có số trùng', 'Đúng khi n chẵn'],
    answer: 0,
    explain: 'Dãy 2 5 3 7 1 4 cho tails = [1, 3, 4] nhưng 1 đứng sau 3 trong dãy gốc.',
  },
  {
    q: 'Cách quy hoạch động O(n²): dp[i] = ?',
    options: ['1 + max dp[j] với j < i và a[j] < a[i] (hoặc 1 nếu không có j)', 'dp[i − 1] + 1', 'max(dp[i − 1], a[i])', 'Số phần tử nhỏ hơn a[i]'],
    answer: 0,
    explain: 'Phần tử đứng trước a[i] trong dãy tăng là một a[j] nhỏ hơn ở phía trước.',
  },
];

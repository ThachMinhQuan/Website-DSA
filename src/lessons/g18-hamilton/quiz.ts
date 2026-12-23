import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Đường Hamilton là gì?',
    options: ['Đường đi qua mỗi ĐỈNH đúng một lần', 'Đường đi qua mỗi CẠNH đúng một lần', 'Đường ngắn nhất qua mọi đỉnh', 'Chu trình có tổng âm'],
    answer: 0,
    explain: 'Qua mỗi cạnh một lần là Euler (bài G17). Hamilton không có tiêu chuẩn đơn giản như đếm bậc.',
  },
  {
    q: 'Quay lui thuần trên đồ thị n đỉnh có thể tốn bao nhiêu bước trong trường hợp xấu?',
    options: ['Cỡ n! (thử mọi thứ tự)', 'O(n²)', 'O(2ⁿ)', 'O(n + m)'],
    answer: 0,
    explain: 'Đồ thị dày mà không có đường Hamilton: phải thử gần như mọi hoán vị. Nhớ trạng thái (mask, v) giảm xuống O(2ⁿ · n²).',
  },
  {
    q: 'Vì sao nhớ (tập đã thăm, đỉnh hiện tại) là đủ, không cần nhớ cả thứ tự đã đi?',
    options: ['Phần đường còn lại chỉ phụ thuộc vào đỉnh đang đứng và những đỉnh còn chưa thăm', 'Vì thứ tự luôn tăng dần', 'Vì đồ thị vô hướng', 'Không đủ, đây là mẹo gần đúng'],
    answer: 0,
    explain: 'Hai cách đi khác nhau đến cùng (mask, v) có cùng tương lai. Đây là trạng thái QHĐ bitmask của bài E12.',
  },
  {
    q: 'Đồ thị hình sao 1 nối 2, 3, 4, 5 có đường Hamilton không?',
    options: ['Không: các lá chỉ nối với 1, mà 1 chỉ đứng giữa được hai lá', 'Có: 2 1 3 4 5', 'Có: 1 2 3 4 5', 'Có nếu thêm đỉnh'],
    answer: 0,
    explain: 'Có hơn 2 đỉnh bậc 1 thì không có đường Hamilton (mỗi đỉnh bậc 1 phải là đầu mút).',
  },
];

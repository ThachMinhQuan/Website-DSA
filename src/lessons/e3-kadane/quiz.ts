import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Dãy 2, −5, 3, 4. cur sau từng vị trí là bao nhiêu?',
    options: ['2, −3, 3, 7', '2, −3, 0, 4', '2, 0, 3, 7', '2, −5, 3, 7'],
    answer: 0,
    explain: 'cur = 2; 2 − 5 = −3; −3 < 0 nên bắt đầu lại: 3; 3 + 4 = 7.',
  },
  {
    q: 'Dãy toàn số âm −5, −2, −8. Đáp án là?',
    options: ['−2', '0', '−15', '−5'],
    answer: 0,
    explain: 'Đoạn phải khác rỗng; đoạn tốt nhất là phần tử lớn nhất. Vì vậy best khởi tạo bằng a[0], không phải 0.',
  },
  {
    q: 'cur có nghĩa chính xác là gì?',
    options: ['Tổng lớn nhất của một đoạn kết thúc đúng tại vị trí i', 'Tổng các số từ đầu tới i', 'Tổng lớn nhất trên đoạn [1, i]', 'Tổng các số dương'],
    answer: 0,
    explain: 'Từ nghĩa này mới suy ra công thức cur_i = max(cur_{i−1}, 0) + a_i.',
  },
  {
    q: 'Cách vét cạn tất cả các đoạn tốn bao lâu với n = 2·10^5?',
    options: ['O(n²) ≈ 2·10^10 phép, quá chậm', 'O(n log n), vừa kịp', 'O(n), như Kadane', 'O(2^n)'],
    answer: 0,
    explain: 'Có n(n+1)/2 đoạn. Kadane chỉ cần O(n).',
  },
];

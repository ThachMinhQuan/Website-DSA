import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Đồ thị n = 10^5 đỉnh, m = 2·10^5 cạnh. Biểu diễn nào không dùng được?',
    options: ['Ma trận kề', 'Danh sách kề', 'Danh sách cạnh', 'Cả ba đều dùng được'],
    answer: 0,
    explain: 'Ma trận cần n² = 10^10 ô, quá bộ nhớ. Hai cách còn lại chỉ tốn O(n + m).',
  },
  {
    q: 'Kiểm tra "có cạnh u – v không?" nhanh nhất với biểu diễn nào?',
    options: ['Ma trận kề: O(1)', 'Danh sách cạnh: O(1)', 'Danh sách kề dạng vector: O(1)', 'Cả ba đều O(1)'],
    answer: 0,
    explain: 'Ma trận đọc một ô. Danh sách cạnh phải duyệt O(m); vector kề phải duyệt O(bậc u).',
  },
  {
    q: 'Đồ thị vô hướng có m cạnh. Tổng độ dài mọi danh sách kề bằng?',
    options: ['2m', 'm', 'n + m', 'n²'],
    answer: 0,
    explain: 'Mỗi cạnh xuất hiện ở hai danh sách: tổng bậc = 2m.',
  },
  {
    q: 'Thuật toán Kruskal (G15) cần duyệt các cạnh theo trọng số tăng dần. Biểu diễn nào hợp nhất?',
    options: ['Danh sách cạnh', 'Ma trận kề', 'Danh sách kề', 'Không biểu diễn nào'],
    answer: 0,
    explain: 'Danh sách cạnh sắp xếp được trực tiếp; hai cách kia phải gom cạnh ra trước.',
  },
];

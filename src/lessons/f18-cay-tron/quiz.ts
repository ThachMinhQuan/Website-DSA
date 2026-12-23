import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Cây trộn n phần tử tốn bao nhiêu bộ nhớ?',
    options: ['O(n log n): mỗi tầng chứa đủ n phần tử', 'O(n)', 'O(n²)', 'O(log n)'],
    answer: 0,
    explain: 'Mỗi phần tử có mặt ở mọi tổ tiên của lá nó: log n + 1 lần.',
  },
  {
    q: 'Một câu hỏi tốn bao nhiêu?',
    options: ['O(log² n)', 'O(log n)', 'O(n)', 'O(1)'],
    answer: 0,
    explain: 'Đoạn tách thành O(log n) nút, mỗi nút tìm nhị phân O(log n).',
  },
  {
    q: 'Có sửa giá trị một phần tử xen kẽ câu hỏi. Cây trộn còn hợp không?',
    options: ['Không: sửa một lá phải sửa dãy sắp của log n nút, mỗi dãy dài tới n', 'Có, O(log n)', 'Có, O(1)', 'Có nếu dùng Python'],
    answer: 0,
    explain: 'Dãy ở nút gần gốc dài O(n). Khi có sửa, cần cấu trúc khác (ví dụ Fenwick lồng, chia căn hoặc xử lý ngoại tuyến).',
  },
  {
    q: 'Muốn đếm số phần tử trong [x, y] (không phải ≤ k) trên đoạn [l, r], làm thế nào?',
    options: ['đếm(≤ y) − đếm(≤ x − 1)', 'đếm(≤ y) + đếm(≤ x)', 'Không làm được', 'đếm(≤ y) − đếm(≤ x)'],
    answer: 0,
    explain: 'Giống mảng cộng dồn trên giá trị: số phần tử ≤ y bỏ đi những phần tử < x.',
  },
];

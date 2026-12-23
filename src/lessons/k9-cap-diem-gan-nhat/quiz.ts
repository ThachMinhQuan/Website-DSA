import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Sau khi giải hai nửa được best = d², điểm nào cần đưa vào dải giữa?',
    options: ['Điểm có |x − midx| < d', 'Mọi điểm của hai nửa', 'Điểm có |y − midy| < d', 'Chỉ điểm gần đường chia nhất mỗi bên'],
    answer: 0,
    explain: 'Một cặp cắt ngang đường chia có khoảng cách < d thì mỗi điểm cách đường chia < d theo phương x.',
  },
  {
    q: 'Vì sao mỗi điểm trong dải chỉ cần so với vài điểm ngay trước nó (theo y)?',
    options: ['Trong hình chữ nhật d × 2d chỉ chứa được hằng số điểm cách nhau ≥ d', 'Vì dải luôn có ≤ 7 điểm', 'Vì các điểm đã sắp theo x', 'Vì best không đổi trong dải'],
    answer: 0,
    explain: 'Các điểm cùng một nửa cách nhau ≥ d, nên mỗi ô vuông d/2 × d/2 có tối đa 1 điểm: hình chữ nhật d × 2d phía trên điểm chứa tối đa 8 điểm.',
  },
  {
    q: 'Nếu ở mỗi lời gọi ta sắp lại dải theo y (thay vì trộn), độ phức tạp là?',
    options: ['O(n log² n)', 'O(n log n)', 'O(n²)', 'O(n)'],
    answer: 0,
    explain: 'Mỗi tầng đệ quy tốn O(n log n) cho việc sắp, có log n tầng. Trộn theo y từ hai nửa đã sắp chỉ tốn O(n) mỗi tầng.',
  },
  {
    q: 'Vì sao bài in bình phương khoảng cách?',
    options: ['Giữ kết quả là số nguyên chính xác; so sánh bình phương tương đương so khoảng cách', 'Vì căn bậc hai không có trong C++', 'Vì bình phương nhỏ hơn', 'Để chạy nhanh hơn O(n log n)'],
    answer: 0,
    explain: 'Khoảng cách không âm nên d1 < d2 ⇔ d1² < d2². Mọi phép tính đều nguyên, không sai số.',
  },
];

import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Trộn hai nửa đã sắp trái = (2, 5, 9) và phải = (3, 4). Khi trộn, tổng cộng thêm bao nhiêu nghịch thế?',
    options: ['4', '2', '6', '5'],
    answer: 0,
    explain: 'Lấy 2 (trái). Lấy 3 (phải): còn 5, 9 bên trái, cộng 2. Lấy 4 (phải): cộng 2. Còn lại 5, 9. Tổng 4: các cặp (5, 3), (5, 4), (9, 3), (9, 4).',
  },
  {
    q: 'Sắp xếp trộn n = 2^20 phần tử có độ sâu đệ quy khoảng bao nhiêu?',
    options: ['20', '2^20', '10', '1000'],
    answer: 0,
    explain: 'Mỗi tầng chia đôi độ dài đoạn, cần log₂ n = 20 tầng để về đoạn 1 phần tử.',
  },
  {
    q: 'Nếu dùng < thay cho ≤ khi so sánh a[i] với a[j] lúc trộn, kết quả đếm với dãy 1 1 sẽ thế nào?',
    options: ['Đếm sai thành 1 nghịch thế', 'Vẫn đúng 0', 'Chương trình lặp vô hạn', 'Đếm thành 2'],
    answer: 0,
    explain: 'a[i] = 1 không nhỏ hơn a[j] = 1 nên lấy bên phải và cộng m − i = 1, trong khi cặp bằng nhau không phải nghịch thế.',
  },
  {
    q: 'Sắp xếp trộn cần thêm bao nhiêu bộ nhớ ngoài mảng a?',
    options: ['O(n) cho mảng tạm, cộng O(log n) cho ngăn xếp đệ quy', 'O(1)', 'O(n log n)', 'O(n²)'],
    answer: 0,
    explain: 'Mảng tmp dài n dùng chung cho mọi lần trộn; ngăn xếp đệ quy sâu log n tầng.',
  },
];

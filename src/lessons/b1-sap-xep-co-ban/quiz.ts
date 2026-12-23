import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Dãy 4 3 2 1 sắp bằng nổi bọt cần bao nhiêu lần đổi chỗ?',
    options: ['6', '4', '3', '12'],
    answer: 0,
    explain: 'Số lần đổi chỗ bằng số nghịch thế. Mọi cặp trong dãy giảm dần đều là nghịch thế: C(4, 2) = 6.',
  },
  {
    q: 'Với dãy đã sắp sẵn n phần tử, thuật toán nào vẫn tốn khoảng n²/2 phép so sánh?',
    options: ['Sắp xếp chọn', 'Nổi bọt có dừng sớm', 'Sắp xếp chèn', 'Cả ba đều chỉ tốn khoảng n phép so sánh'],
    answer: 0,
    explain: 'Sắp xếp chọn luôn duyệt hết phần còn lại để tìm phần tử nhỏ nhất. Nổi bọt dừng sau một lượt, sắp xếp chèn mỗi phần tử chỉ so sánh một lần.',
  },
  {
    q: 'Dãy (2, a) (2, c) (1, b) sắp theo số đứng đầu. Thuật toán nào đưa (2, c) lên trước (2, a), tức là không ổn định?',
    options: ['Sắp xếp chọn', 'Nổi bọt', 'Sắp xếp chèn', 'Không thuật toán nào trong ba'],
    answer: 0,
    explain: 'Sắp xếp chọn đổi chỗ xa: lượt đầu đổi (2, a) với (1, b), được (1, b) (2, c) (2, a). Nổi bọt và chèn chỉ dời phần tử qua những phần tử lớn hơn hẳn nên giữ nguyên thứ tự các số bằng nhau.',
  },
  {
    q: 'Sắp xếp chèn trên dãy 1 2 3 5 4 6 7 8 dời bao nhiêu lần?',
    options: ['1', '0', '4', '7'],
    answer: 0,
    explain: 'Chỉ có một nghịch thế (5, 4): khi chèn 4, dời 5 sang phải một lần. Sắp xếp chèn rất nhanh với dãy gần sắp.',
  },
];

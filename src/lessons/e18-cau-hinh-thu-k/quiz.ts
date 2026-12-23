import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Có bao nhiêu xâu tốt dài 3?',
    options: ['5', '4', '6', '8'],
    answer: 0,
    explain: '000, 001, 010, 100, 101.',
  },
  {
    q: 'n = 4. Nhánh bắt đầu bằng 0 có c[3] = 5 xâu. Xâu thứ 7 bắt đầu bằng gì?',
    options: ['1, và là xâu thứ 2 trong nhánh 1', '0', '1, và là xâu thứ 7 trong nhánh 1', 'Không tồn tại'],
    answer: 0,
    explain: '7 > 5 nên bỏ qua nhánh 0, k = 7 − 5 = 2.',
  },
  {
    q: 'Liệt kê từng xâu rồi lấy cái thứ k tốn bao nhiêu với n = 85?',
    options: ['Khoảng 6,8·10¹⁷ xâu, không thể', 'O(n)', 'O(n²)', 'O(2ⁿ) nhưng vẫn kịp'],
    answer: 0,
    explain: 'Trừ dần theo nhánh chỉ cần n bước.',
  },
  {
    q: 'Bài ngược lại: cho một xâu tốt, tìm thứ tự của nó. Làm thế nào?',
    options: ['Cộng số xâu của các nhánh 0 bị vượt qua mỗi khi xâu có chữ số 1, rồi cộng 1', 'Đếm số chữ số 1', 'Đổi xâu sang số nhị phân', 'Không làm được'],
    answer: 0,
    explain: 'Đó là phép ngược của trừ dần: mỗi lần đi nhánh 1, mọi xâu của nhánh 0 đứng trước nó.',
  },
];

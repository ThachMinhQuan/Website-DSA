import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Chọn 3 bạn trong 5 bạn đi trực nhật (không phân biệt vai trò). Đó là loại cấu hình nào, có bao nhiêu cách?',
    options: ['Tổ hợp chập 3 của 5: 10 cách', 'Chỉnh hợp chập 3 của 5: 60 cách', 'Chỉnh hợp lặp: 125 cách', 'Hoán vị: 120 cách'],
    answer: 0,
    explain: 'Không phân biệt thứ tự, không lặp: C(5, 3) = 10.',
  },
  {
    q: 'Vì sao sinh tổ hợp bằng dãy tăng ngặt thì không bị trùng?',
    options: ['Mỗi tập con k phần tử có đúng một cách viết tăng dần', 'Vì kiểm tra used[]', 'Vì in theo thứ tự từ điển', 'Vì k nhỏ'],
    answer: 0,
    explain: '{3, 1, 2} và {1, 2, 3} là một tập; ép viết tăng dần thì chỉ còn dạng 1 2 3.',
  },
  {
    q: 'Tổ hợp chập 3 của 5, vị trí đầu tiên được thử những giá trị nào (code có cận trên)?',
    options: ['1, 2, 3', '1, 2, 3, 4, 5', '1 đến 4', 'chỉ 1'],
    answer: 0,
    explain: 'to = n − (k − pos − 1) = 5 − 2 = 3. Nếu a[0] = 4 thì không đủ hai số lớn hơn 4 trong 1..5.',
  },
  {
    q: 'Mật khẩu 4 ký tự, mỗi ký tự là chữ số 0..9, được lặp. Đó là loại nào?',
    options: ['Chỉnh hợp lặp: 10^4 cấu hình', 'Tổ hợp lặp: C(13, 4)', 'Chỉnh hợp không lặp: 5040', 'Tổ hợp: 210'],
    answer: 0,
    explain: 'Có phân biệt thứ tự (1234 khác 4321) và được lặp: 10 · 10 · 10 · 10.',
  },
];

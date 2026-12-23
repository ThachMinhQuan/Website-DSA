import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Nhân hai số có n và m chữ số. Tích có nhiều nhất bao nhiêu chữ số?',
    options: ['n · m', 'n + m', 'max(n, m) + 1', 'n + m + 1'],
    answer: 1,
    explain: 'A < 10^n và B < 10^m nên A·B < 10^(n+m): tối đa n + m chữ số. Ví dụ 99 · 99 = 9801 có 4 chữ số.',
  },
  {
    q: 'So sánh hai số lớn (không có 0 ở đầu) "123" và "45" bằng phép so sánh xâu a < b cho kết quả gì?',
    options: ['"123" < "45" là đúng, nên so sánh xâu sai', '"123" < "45" là sai, nên so sánh xâu đúng', 'Lỗi biên dịch', 'Phụ thuộc trình biên dịch'],
    answer: 0,
    explain: 'So sánh xâu xét ký tự đầu: \'1\' < \'4\'. Phải so độ dài trước, chỉ so như xâu khi cùng độ dài.',
  },
  {
    q: 'Chia số lớn A cho B = 10^9 bằng cách hạ từng chữ số. Vì sao biến r phải là long long?',
    options: [
      'Vì A có thể có rất nhiều chữ số',
      'Vì r < B nhưng r · 10 + 9 có thể tới gần 10^10, vượt int',
      'Vì thương có thể lớn hơn 10',
      'Không cần, int là đủ',
    ],
    answer: 1,
    explain: 'r luôn < B ≤ 10^9, nhưng bước hạ chữ số tạm thời nhân r với 10 trước khi chia: tới 10^10 − 1.',
  },
  {
    q: 'Trong phép nhân, sau khi cộng dồn hết các tích (chưa xử lý nhớ), c[2] của 327 × 46 bằng bao nhiêu?',
    options: ['12', '26', '14', '6'],
    answer: 1,
    explain: 'Chữ số lưu từ hàng đơn vị: a = [7, 2, 3], b = [6, 4]. Hàng 10^2 nhận các cặp i + j = 2: a[2]·b[0] + a[1]·b[1] = 3·6 + 2·4 = 26.',
  },
];

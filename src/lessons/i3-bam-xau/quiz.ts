import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Vì sao mã đoạn [l, r) là h[r] − h[l]·B^(r − l) chứ không phải h[r] − h[l]?',
    options: ['Trong h[r], phần đầu h[l] đã bị nhân thêm B đúng r − l lần', 'Để kết quả luôn dương', 'Vì B là số nguyên tố', 'Hai cách như nhau'],
    answer: 0,
    explain: 'Mỗi lần thêm một ký tự, toàn bộ mã cũ nhân B. Sau r − l ký tự nữa, h[l] đã thành h[l]·B^(r−l) trong h[r].',
  },
  {
    q: 'Hai đoạn có mã bằng nhau theo một mô-đun M. Kết luận nào đúng?',
    options: ['Rất có thể giống nhau, nhưng vẫn có thể là va chạm', 'Chắc chắn giống nhau', 'Chắc chắn khác nhau', 'Không kết luận được gì'],
    answer: 0,
    explain: 'Có vô số xâu mà chỉ có M mã: hai xâu khác nhau trùng mã là có thể. Mã khác nhau thì chắc chắn khác nhau.',
  },
  {
    q: 'Mã ký tự đặt a = 0, b = 1, … gây lỗi gì?',
    options: ['"a", "aa", "aaa" đều có mã 0: các xâu chỉ khác số chữ a ở đầu bị trùng mã', 'Không lỗi gì', 'Tràn số', 'Chạy chậm hơn'],
    answer: 0,
    explain: 'Chữ a thêm vào đầu chỉ nhân thêm 0·B^k. Bắt đầu từ 1 thì mỗi chữ đều góp phần khác 0.',
  },
  {
    q: 'Trong C++, h[l]·p[len] với h, p < 10^9+7 cần kiểu gì?',
    options: ['long long (tích tới ~10^18)', 'int là đủ', 'double', 'unsigned int'],
    answer: 0,
    explain: 'Tích hai số cỡ 10^9 là cỡ 10^18: vượt int nhưng vừa long long (tối đa ~9,2·10^18).',
  },
];

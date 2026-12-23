import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Mảng z của "abab" (quy ước z[0] = n) là gì?',
    options: ['4 0 2 0', '4 0 2 1', '4 1 2 0', '0 0 1 2'],
    answer: 0,
    explain: 's[1..] = "bab" không bắt đầu bằng a; s[2..] = "ab" khớp 2; s[3..] = "b" khớp 0. "0 0 1 2" là hàm tiền tố π, khác z.',
  },
  {
    q: 'i nằm trong hộp [l, r) và z[i − l] = 5, r − i = 3. Biết gì về z[i]?',
    options: ['z[i] ≥ 3, phải so tiếp từ vị trí r', 'z[i] = 5', 'z[i] = 3', 'z[i] ≤ 3'],
    answer: 0,
    explain: 'Phần trong hộp chắc chắn khớp 3 ký tự; ngoài r chưa biết nên phải so thêm. (Nếu z[i − l] < r − i thì z[i] = z[i − l] luôn.)',
  },
  {
    q: 'Vì sao hàm Z chạy O(n) dù có vòng while?',
    options: ['Mỗi lần so khớp thành công trong while đẩy r tăng 1, mà r ≤ n', 'while chạy tối đa 1 lần mỗi i', 'Vì chép z[i − l] luôn đúng', 'Vì xâu chỉ có chữ thường'],
    answer: 0,
    explain: 'Khớp ở vị trí i + z[i] ≥ r, nên sau đó r tăng. Mỗi i có thêm tối đa một lần so thất bại: tổng ≤ 2n.',
  },
  {
    q: 'Để tìm P trong T bằng hàm Z, ta tính z của xâu nào và tìm gì?',
    options: ['P + "#" + T, tìm các ô z = |P|', 'T + P, tìm z lớn nhất', 'P, tìm z = 0', 'T, tìm z = |P|'],
    answer: 0,
    explain: '# không có trong P, T nên z không vượt |P|; z[i] = |P| ở phần T nghĩa là P bắt đầu tại đó.',
  },
];

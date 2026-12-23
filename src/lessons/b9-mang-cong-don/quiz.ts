import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Dãy a = 3, 1, 4, 1, 5. Mảng cộng dồn S với S[0] = 0, S[i] = a1 + … + ai. Tổng a2 + a3 + a4 tính thế nào?',
    options: ['S[4] − S[1] = 9 − 3 = 6', 'S[4] − S[2] = 9 − 4 = 5', 'S[3] − S[1] = 8 − 3 = 5', 'S[5] − S[2] = 14 − 4 = 10'],
    answer: 0,
    explain: 'Tổng đoạn [l, r] = S[r] − S[l − 1]. S = 0, 3, 4, 8, 9, 14 nên S[4] − S[1] = 6 = 1 + 4 + 1.',
  },
  {
    q: 'Vì sao công thức dựng P[i][j] có dấu trừ P[i−1][j−1]?',
    options: ['Hình phía trên và hình bên trái chồng nhau đúng ở hình (1,1)–(i−1,j−1), bị cộng hai lần', 'Để tránh tràn số', 'Vì a[i][j] có thể âm', 'Để P[0][0] bằng 0'],
    answer: 0,
    explain: 'P[i−1][j] và P[i][j−1] cùng chứa hình (1,1)–(i−1,j−1). Đây là bao hàm loại trừ (bài A14) với hai tập.',
  },
  {
    q: 'Lưới 1000 × 1000, 10^6 truy vấn. Mảng cộng dồn tốn khoảng bao nhiêu phép tính, so với cộng thẳng từng truy vấn?',
    options: ['Khoảng 2·10^6, so với tới 10^12', 'Khoảng 10^12 cả hai', 'Khoảng 10^9, so với 10^6', 'Khoảng 10^6, so với 10^9'],
    answer: 0,
    explain: 'Dựng bảng 10^6 ô, mỗi truy vấn O(1): 10^6. Cộng thẳng mỗi truy vấn tới 10^6 ô: 10^12.',
  },
  {
    q: 'Mảng cộng dồn không dùng được khi nào?',
    options: ['Khi mảng bị sửa giá trị xen giữa các truy vấn', 'Khi có số âm', 'Khi truy vấn là đoạn dài', 'Khi n lớn hơn 10^5'],
    answer: 0,
    explain: 'Sửa một phần tử làm thay đổi O(n) ô của mảng cộng dồn. Khi vừa sửa vừa hỏi, dùng cây Fenwick (F13) hoặc cây phân đoạn (F15).',
  },
];

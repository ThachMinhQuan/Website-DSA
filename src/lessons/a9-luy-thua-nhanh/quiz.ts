import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Tính 3^13 bằng lũy thừa nhanh. 13 = 1101 ở cơ số 2. Kết quả là tích của những lũy thừa nào?',
    options: ['3^1 · 3^4 · 3^8', '3^1 · 3^2 · 3^8', '3^2 · 3^4 · 3^8', '3^13 phải nhân 13 lần'],
    answer: 0,
    explain: '13 = 8 + 4 + 1, các bit 0, 2, 3 bằng 1.',
  },
  {
    q: 'Với b = 10^18, vòng lặp chạy khoảng bao nhiêu lần?',
    options: ['18', '60', '10^9', '10^18'],
    answer: 1,
    explain: '10^18 < 2^60, nên b có 60 bit.',
  },
  {
    q: 'm = 10^9 + 7, a < m. Vì sao a * a % m không tràn long long?',
    options: ['Vì a * a luôn < 2^31', 'Vì a * a < (10^9 + 7)² ≈ 10^18 < 9,2·10^18', 'Vì C++ tự lấy modulo', 'Có tràn, phải dùng __int128'],
    answer: 1,
    explain: 'long long chứa tới khoảng 9,2·10^18. Với m tới 3·10^9 thì m² vượt giới hạn và cần __int128 hoặc nhân Ấn Độ.',
  },
  {
    q: 'Hàm viết res = 1 thay vì res = 1 % m. Truy vấn nào cho kết quả sai?',
    options: ['a = 2, b = 0, m = 5', 'a = 7, b = 0, m = 1', 'a = 0, b = 3, m = 10', 'a = 3, b = 1, m = 2'],
    answer: 1,
    explain: 'Với b = 0, vòng lặp không chạy và trả về res. Khi m = 1 phải trả về 0, nhưng res = 1.',
  },
];

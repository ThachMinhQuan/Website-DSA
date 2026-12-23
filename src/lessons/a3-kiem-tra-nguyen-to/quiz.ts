import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Chạy smallestDivisor(221). Hàm trả về ở d bằng bao nhiêu?',
    options: ['13', '15', '17', '221'],
    answer: 0,
    explain: '221 lẻ, thử 3, 5, 7, 9, 11 đều không chia hết; 221 = 13 · 17 nên dừng ở d = 13 (13·13 = 169 ≤ 221). Hàm không bao giờ thử tới 17 vì 17·17 > 221.',
  },
  {
    q: 'Vì sao chỉ cần thử d ≤ √n?',
    options: [
      'Vì số nguyên tố luôn nhỏ hơn √n',
      'Vì nếu n = a · b với 1 < a ≤ b thì a ≤ √n',
      'Vì các số lớn hơn √n không thể là ước',
      'Vì máy tính không tính được căn của số lớn',
    ],
    answer: 1,
    explain: 'Nếu cả a và b đều lớn hơn √n thì a·b > n, vô lý. Vậy hợp số luôn có một ước ≤ √n. Các số lớn hơn √n vẫn có thể là ước (như 17 của 221), nhưng khi đó ước cặp đôi của nó nhỏ hơn √n.',
  },
  {
    q: 'Với n ≈ 10^12 là số nguyên tố, vòng lặp chỉ thử d lẻ chạy khoảng bao nhiêu lần?',
    options: ['10^12', '10^6', '5 · 10^5', '40'],
    answer: 2,
    explain: '√(10^12) = 10^6, chỉ lấy số lẻ nên khoảng 5 · 10^5 lần.',
  },
  {
    q: 'Viết điều kiện vòng lặp là d <= sqrt(n) (dùng hàm sqrt trả về số thực). Nguy cơ là gì?',
    options: ['Chạy chậm hơn nhiều lần', 'Sai số làm tròn có thể làm bỏ sót d = √n khi n là bình phương lớn', 'Không có nguy cơ nào', 'Lỗi biên dịch'],
    answer: 1,
    explain: 'sqrt trả về double. Với n lớn, sqrt(n) có thể ra 999999.9999 thay vì 1000000, làm bỏ qua đúng ước cần tìm. Viết d * d <= n chỉ dùng số nguyên nên luôn chính xác.',
  },
];

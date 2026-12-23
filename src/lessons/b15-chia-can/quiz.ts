import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'n = 10^4, B = 100. Hỏi tổng đoạn [1, 10^4] chạm bao nhiêu ô?',
    options: ['Khoảng 300: 100 phần tử khối 0, 98 khối giữa, 100 phần tử khối 99', 'Khoảng 10^4', 'Đúng 100 khối', 'Khoảng 10'],
    answer: 0,
    explain: 'Code luôn cộng từng phần tử ở khối của l và khối của r (kể cả khi chúng trọn), chỉ các khối 1..98 được cộng bằng tổng khối. Vẫn là O(√n), so với 10^4 của cách cộng thẳng.',
  },
  {
    q: 'Vì sao chọn B ≈ √n?',
    options: ['Chi phí hỏi là B + n / B, nhỏ nhất khi B = √n', 'Vì √n là số nguyên tố', 'Để số khối bằng số phần tử', 'Để gán nhanh hơn'],
    answer: 0,
    explain: 'Phần lẻ tốn O(B), các khối trọn tốn O(n / B). Theo bất đẳng thức Cô-si, B + n/B ≥ 2√n, dấu bằng khi B = √n.',
  },
  {
    q: 'Muốn hỗ trợ "cộng v vào cả đoạn [l, r]" thì mỗi khối cần lưu thêm gì?',
    options: [
      'Một giá trị "cộng chờ" (lazy) áp cho cả khối',
      'Không cần thêm gì',
      'Mảng cộng dồn của khối',
      'Phần tử lớn nhất của khối',
    ],
    answer: 0,
    explain: 'Khối trọn: tăng lazy[b] và blk[b] += v · B trong O(1). Phần lẻ: cộng từng phần tử. Khi đọc a[i] nhớ cộng lazy[i / B].',
  },
  {
    q: 'So với cây phân đoạn (F15), chia căn thường được dùng khi nào?',
    options: [
      'Khi thông tin của khối khó gộp nhanh theo kiểu cây, hoặc cần cài nhanh, đơn giản',
      'Khi cần O(log n) mỗi thao tác',
      'Khi n tới 10^9',
      'Không bao giờ, cây phân đoạn luôn tốt hơn',
    ],
    answer: 0,
    explain: 'O(√n) chậm hơn O(log n) nhưng khối có thể lưu cấu trúc phức tạp (mảng đã sắp xếp, mảng đếm). Đó cũng là nền của thuật toán Mo (B16).',
  },
];

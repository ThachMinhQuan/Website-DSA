import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'A, B nằm hai phía đường CD nhưng C, D nằm cùng phía đường AB. Hai đoạn có cắt nhau không?',
    options: ['Không: đường AB không đi qua giữa C và D', 'Có, vì A, B khác phía', 'Có, nếu |AB| > |CD|', 'Chưa biết, phải tính giao điểm'],
    answer: 0,
    explain: 'Điều kiện cắt cần cả hai chiều. Một chiều chỉ nói đường thẳng CD cắt đoạn AB, giao điểm có thể nằm ngoài đoạn CD.',
  },
  {
    q: 'Vì sao nên nhân hai giá trị sgn (−1, 0, 1) thay vì nhân hai tích có hướng?',
    options: ['Hai tích có hướng tới 8·10^18, nhân với nhau tràn long long', 'Nhân sgn nhanh hơn đáng kể', 'Tích có hướng có thể là số thực', 'Không khác gì nhau'],
    answer: 0,
    explain: '(8·10^18)² vượt xa mọi kiểu nguyên. Chỉ cần dấu nên lấy sgn trước rồi mới nhân.',
  },
  {
    q: 'Đoạn (0,0)–(2,0) và (2,0)–(5,0) thuộc loại nào?',
    options: ['CHAM', 'CHONG', 'CAT', 'KHONG'],
    answer: 0,
    explain: 'Thẳng hàng, phần chung chỉ là một điểm (2, 0): lo = hi.',
  },
  {
    q: 'Khi bốn ccw đều bằng 0, cần thêm bước gì?',
    options: ['Xét chồng lấn của hai khoảng trên đường thẳng chung', 'Kết luận luôn là CAT', 'Kết luận luôn là KHONG', 'Tính góc giữa hai đoạn'],
    answer: 0,
    explain: 'Thẳng hàng có thể rời nhau, chạm một điểm hoặc chồng một đoạn. Sắp đầu mút theo (x, y) rồi so lo, hi.',
  },
];

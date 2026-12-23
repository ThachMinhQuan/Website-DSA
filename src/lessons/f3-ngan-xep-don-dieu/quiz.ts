import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Hình chữ nhật lớn nhất luôn có chiều cao bằng chiều cao của một cột nào đó. Vì sao?',
    options: ['Nếu thấp hơn mọi cột trong đoạn thì nâng lên được tới cột thấp nhất đoạn', 'Vì các cột có chiều cao nguyên', 'Vì có cột giả', 'Không đúng'],
    answer: 0,
    explain: 'Cố định đoạn [l, r], chiều cao tốt nhất là min đoạn, chính là chiều cao một cột.',
  },
  {
    q: 'Ngăn xếp (từ đáy) chứa các cột cao 1, 4, 6. Gặp cột cao 5. Những cột nào bị lấy ra?',
    options: ['Chỉ cột cao 6', 'Cột 6 và 4', 'Không cột nào', 'Cả ba'],
    answer: 0,
    explain: 'Lấy ra khi đỉnh ≥ 5: chỉ 6. Cột 4 < 5 nên dừng, rồi đẩy 5.',
  },
  {
    q: 'Vì sao thêm cột giả cao 0 ở cuối?',
    options: ['Để mọi cột còn trong ngăn xếp bị lấy ra và được tính diện tích', 'Để tránh chia cho 0', 'Để ngăn xếp không rỗng', 'Để đếm số cột'],
    answer: 0,
    explain: 'Các cột còn lại kéo được tới mép phải; cột 0 thấp hơn tất cả nên lấy hết ra.',
  },
  {
    q: 'Ngăn xếp đơn điệu cũng giải được bài nào sau đây trong O(n)?',
    options: ['Với mỗi i, tìm j gần nhất bên trái có a[j] < a[i]', 'Sắp xếp dãy', 'Tìm phần tử thứ k', 'Đếm số nghịch thế'],
    answer: 0,
    explain: 'Sau khi lấy ra các phần tử ≥ a[i], đỉnh chính là phần tử nhỏ hơn gần nhất bên trái.',
  },
];

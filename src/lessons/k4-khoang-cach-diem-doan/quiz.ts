import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'A(0, 0), B(4, 0), P(7, 4). Khoảng cách từ P tới đoạn AB là?',
    options: ['5', '4', '3', '√65'],
    answer: 0,
    explain: 'AP·AB = 28 > |AB|² = 16 nên hình chiếu nằm sau B; điểm gần nhất là B(4, 0), |BP| = √(9 + 16) = 5. Khoảng cách tới đường là 4.',
  },
  {
    q: 'Vì sao khoảng cách tới đường AB bằng |AB × AP| / |AB|?',
    options: ['|AB × AP| là diện tích hình bình hành, chia đáy |AB| được chiều cao', 'Đó là định nghĩa tích có hướng', 'Vì AB × AP = AB·AP', 'Chỉ đúng khi AB song song trục hoành'],
    answer: 0,
    explain: 'Chiều cao từ P xuống đáy AB chính là khoảng cách từ P tới đường AB.',
  },
  {
    q: 'Để biết hình chiếu nằm trong đoạn mà không chia, so sánh gì?',
    options: ['0 ≤ AP·AB ≤ |AB|²', '0 ≤ AB × AP ≤ |AB|²', '|AP| ≤ |AB|', 'AP·AB ≥ 0'],
    answer: 0,
    explain: 't = AP·AB / |AB|² và mẫu dương, nên 0 ≤ t ≤ 1 tương đương 0 ≤ AP·AB ≤ |AB|². Chỉ xét AP·AB ≥ 0 thì bỏ sót trường hợp vượt qua B.',
  },
  {
    q: 'Khoảng cách tới đoạn luôn thế nào so với khoảng cách tới đường chứa đoạn?',
    options: ['Lớn hơn hoặc bằng', 'Nhỏ hơn hoặc bằng', 'Luôn bằng nhau', 'Không so sánh được'],
    answer: 0,
    explain: 'Đoạn là tập con của đường; khoảng cách tới tập nhỏ hơn không thể nhỏ hơn. Bằng nhau khi hình chiếu rơi vào đoạn.',
  },
];

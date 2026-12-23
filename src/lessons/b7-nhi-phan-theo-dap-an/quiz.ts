import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Các khúc gỗ dài 5, 9, 2, cần m = 7 khúc. Với L = 3, cắt được bao nhiêu khúc và L = 3 có đạt không?',
    options: ['1 + 3 + 0 = 4 khúc, không đạt', '1 + 3 + 1 = 5 khúc, không đạt', '5 + 9 + 2 = 16 khúc, đạt', '2 + 3 + 0 = 5 khúc, không đạt'],
    answer: 0,
    explain: '5/3 = 1, 9/3 = 3, 2/3 = 0 (lấy phần nguyên). 4 < 7 nên không đạt.',
  },
  {
    q: 'Độ dài khúc gỗ tới 10^9. Tìm nhị phân trên L cần khoảng bao nhiêu lần gọi hàm kiểm tra?',
    options: ['30', '10^9', '1000', '60'],
    answer: 0,
    explain: 'Mỗi lần khoảng còn một nửa: log₂(10^9) ≈ 30.',
  },
  {
    q: 'Điều kiện nào là bắt buộc để tìm nhị phân theo đáp án?',
    options: [
      'Hàm kiểm tra đơn điệu: nếu L đạt thì mọi L nhỏ hơn cũng đạt (hoặc ngược lại)',
      'Mảng đầu vào phải được sắp xếp',
      'Đáp án phải là số chẵn',
      'Hàm kiểm tra phải chạy O(1)',
    ],
    answer: 0,
    explain: 'Đơn điệu nghĩa là trục đáp án chia thành một đoạn "đạt" liền và một đoạn "không đạt" liền, nên một lần thử loại được cả một phía.',
  },
  {
    q: 'Viết lo = mid thay cho lo = mid + 1 (vòng lặp vẫn là while (lo <= hi)). Điều gì có thể xảy ra?',
    options: ['Lặp vô hạn khi lo = hi và mid đạt', 'Đáp án nhỏ hơn 1', 'Chạy nhanh hơn', 'Không thay đổi gì'],
    answer: 0,
    explain: 'Khi lo = hi, mid = lo; nếu đạt thì lo = mid không đổi, vòng lặp không bao giờ dừng.',
  },
];

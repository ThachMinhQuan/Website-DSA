import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'n = 72 = 2³ · 3². n có bao nhiêu ước dương?',
    options: ['6', '12', '5', '72'],
    answer: 1,
    explain: '(3 + 1)(2 + 1) = 12. Số mũ của 2 chọn từ 0 đến 3, của 3 chọn từ 0 đến 2.',
  },
  {
    q: 'φ(36) bằng bao nhiêu?',
    options: ['12', '18', '24', '9'],
    answer: 0,
    explain: '36 = 2² · 3². φ = 36 · (1 − 1/2)(1 − 1/3) = 36 · 1/2 · 2/3 = 12. Số mũ không ảnh hưởng đến các nhân tử (1 − 1/p).',
  },
  {
    q: 'Tổng các ước của 18 = 2 · 3² là bao nhiêu?',
    options: ['39', '21', '27', '36'],
    answer: 0,
    explain: '(1 + 2)(1 + 3 + 9) = 3 · 13 = 39. Kiểm tra: 1 + 2 + 3 + 6 + 9 + 18 = 39.',
  },
  {
    q: 'Trong C++, vì sao viết phi = phi / p * (p - 1) chứ không phải phi * (p - 1) / p?',
    options: [
      'Hai cách cho kết quả khác nhau khi phi chia hết cho p',
      'Nhân trước có thể tràn long long khi phi gần 10^18; chia trước luôn chính xác vì p chia hết phi',
      'Phép chia nhanh hơn phép nhân',
      'Để kết quả làm tròn lên',
    ],
    answer: 1,
    explain: 'p là ước của phi ở mọi bước, nên chia trước không mất gì mà giữ số nhỏ. Với n ≤ 10^12 cả hai đều chạy, nhưng thói quen chia trước tránh lỗi khi n lớn hơn.',
  },
];

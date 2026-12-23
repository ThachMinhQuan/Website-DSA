import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Đồng xu (k = 2, mặt 1 hoặc 2), n = 2. Kỳ vọng số lần tung?',
    options: ['1,5', '2', '1', '1,25'],
    answer: 0,
    explain: 'Lần đầu ra 2 (xác suất 1/2) là xong; ra 1 thì cần thêm đúng 1 lần. 1 + 1/2 · 1 = 1,5.',
  },
  {
    q: 'Vì sao tính E từ s lớn về s nhỏ?',
    options: ['E[s] cần các E[s + d] với s + d > s', 'Để tiết kiệm bộ nhớ', 'Vì xác suất giảm dần', 'Không quan trọng'],
    answer: 0,
    explain: 'Sau một lần tung tổng tăng, nên trạng thái đích lớn hơn: tính các trạng thái lớn trước.',
  },
  {
    q: '3/2 mod 10⁹ + 7 bằng?',
    options: ['500000005', '1', '1500000010', '333333336'],
    answer: 0,
    explain: '3 · 2⁻¹ = 3 · 500000004 mod p = 500000005.',
  },
  {
    q: 'Kỳ vọng có tính chất nào giúp viết E[s] = 1 + (1/k)·ΣE[s+d]?',
    options: ['Tuyến tính và công thức xác suất toàn phần', 'Kỳ vọng luôn là số nguyên', 'Các lần tung phụ thuộc nhau', 'Chỉ đúng khi k = 6'],
    answer: 0,
    explain: 'Chia theo kết quả lần tung đầu (xác suất toàn phần), cộng 1 cho lần tung đó (tuyến tính).',
  },
];

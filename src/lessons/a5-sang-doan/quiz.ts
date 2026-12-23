import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'L = 100, p = 7. Bội đầu tiên của 7 cần gạch trong đoạn là số nào?',
    options: ['98', '105', '49', '107'],
    answer: 1,
    explain: '⌈100/7⌉ = 15, 15·7 = 105 ≥ 100. Còn p² = 49 nhỏ hơn, nên start = max(49, 105) = 105.',
  },
  {
    q: 'Đoạn [2, 30]. Nếu bỏ max(p·p, …) và chỉ dùng ⌈L/p⌉·p thì điều gì xảy ra?',
    options: ['Không có gì thay đổi', 'Các số nguyên tố p ≤ √30 bị gạch nhầm', 'Vòng lặp không dừng', 'Bỏ sót hợp số'],
    answer: 1,
    explain: 'Với p = 2, ⌈2/2⌉·2 = 2 nên chính 2 bị gạch. Tương tự 3 và 5. Kết quả thiếu ba số nguyên tố.',
  },
  {
    q: 'R = 10^12, R − L = 10^6. Mảng nào cần tạo?',
    options: ['Mảng 10^12 phần tử', 'Mảng 10^6 + 1 phần tử cho đoạn và mảng 10^6 + 1 phần tử để sàng đến √R', 'Chỉ mảng 10^6 + 1 phần tử cho đoạn', 'Không cần mảng'],
    answer: 1,
    explain: 'Cần các số nguyên tố ≤ √R = 10^6 (sàng thường) và mảng đánh dấu cho đoạn, mỗi mảng khoảng 1 MB.',
  },
  {
    q: 'Số x trong đoạn được lưu ở ô nào của mảng seg?',
    options: ['seg[x]', 'seg[x − L]', 'seg[R − x]', 'seg[x % (R − L + 1)]'],
    answer: 1,
    explain: 'Phép dời chỉ số: ô 0 ứng với L, ô k ứng với L + k.',
  },
];

import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Vì sao phải điền bảng theo độ dài đoạn tăng dần?',
    options: ['dp[l][r] cần các đoạn con ngắn hơn đã được tính', 'Để tiết kiệm bộ nhớ', 'Vì l phải nhỏ hơn r', 'Không bắt buộc, chiều nào cũng được'],
    answer: 0,
    explain: 'Hai đoạn (l..k) và (k+1..r) đều ngắn hơn (l..r). Duyệt l tăng, r tăng thông thường sẽ đọc ô chưa tính.',
  },
  {
    q: 'Ba đống 1, 2, 3. Chi phí nhỏ nhất?',
    options: ['9', '8', '11', '6'],
    answer: 0,
    explain: 'Gộp 1 + 2 = 3 (tốn 3), rồi 3 + 3 = 6 (tốn 6): tổng 9. Gộp 2 + 3 trước tốn 5 + 6 = 11.',
  },
  {
    q: 'Thuật toán có ba vòng lặp: độ dài, l, k. Độ phức tạp?',
    options: ['O(n³)', 'O(n²)', 'O(n² log n)', 'O(2ⁿ)'],
    answer: 0,
    explain: 'Có O(n²) đoạn, mỗi đoạn thử O(n) điểm cắt.',
  },
  {
    q: 'Với nhân dãy ma trận kích thước p₀×p₁, p₁×p₂, ..., phần "chi phí lần cuối" là gì?',
    options: ['p_{l−1} · p_k · p_r', 'Tổng p_l..p_r', 'p_l · p_r', '0'],
    answer: 0,
    explain: 'Nhân ma trận (p_{l−1}×p_k) với (p_k×p_r) tốn p_{l−1}·p_k·p_r phép nhân; khác gộp đá, chi phí này phụ thuộc k.',
  },
];

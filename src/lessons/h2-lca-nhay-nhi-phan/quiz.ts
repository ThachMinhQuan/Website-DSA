import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'up[k][v] được tính từ đâu?',
    options: ['up[k−1][ up[k−1][v] ]', 'up[k−1][v] + 1', 'up[k][ up[0][v] ]', 'up[0][v] · 2^k'],
    answer: 0,
    explain: 'Nhảy 2^k bậc = nhảy 2^(k−1) bậc, rồi từ đó nhảy thêm 2^(k−1) bậc.',
  },
  {
    q: 'Muốn nâng u lên 13 bậc, ta nhảy những bước nào?',
    options: ['8, 4, 1 (các bit 1 của 13 = 1101₂)', '13 bước 1', '16 rồi lùi 3', '8 và 5'],
    answer: 0,
    explain: 'Mỗi bit 1 của hiệu độ sâu ứng với một lần nhảy, tổng cộng ≤ log n lần.',
  },
  {
    q: 'Ở pha nhảy cả hai, vì sao chỉ nhảy khi up[k][u] ≠ up[k][v]?',
    options: ['Đích trùng nhau có thể đã vượt quá LCA; giữ u, v luôn ở ngay dưới LCA', 'Để tiết kiệm bộ nhớ', 'Vì đích trùng nhau là đáp án sai', 'Không cần điều kiện này'],
    answer: 0,
    explain: 'Sau khi thử k từ lớn xuống nhỏ, u và v là hai con khác nhau của LCA; đáp án là cha của u.',
  },
  {
    q: 'Bảng up cần bao nhiêu bộ nhớ với n = 10^5?',
    options: ['Khoảng 17 · 10^5 số nguyên', '10^5 số nguyên', '10^10 số nguyên', '2^17 số nguyên'],
    answer: 0,
    explain: 'LOG = ⌈log₂ n⌉ = 17 hàng, mỗi hàng n + 1 số: O(n log n).',
  },
];

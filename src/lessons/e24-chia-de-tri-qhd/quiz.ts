import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Điều kiện để dùng tối ưu chia để trị cho dp[t][i] = min_j dp[t−1][j] + cost(j+1, i)?',
    options: ['opt(i) không giảm theo i', 'cost luôn dương', 'k nhỏ hơn log n', 'dp[t][i] tăng theo t'],
    answer: 0,
    explain: 'Nhờ opt đơn điệu mới chặn được khoảng thử của hai nửa. Đủ để có điều này: cost thoả bất đẳng thức tứ giác.',
  },
  {
    q: 'Đoạn i ∈ [1, 8], khoảng j ∈ [0, 7]. mid = 4 có opt = 2. Nửa phải [5, 8] thử j trong?',
    options: ['[2, 7]', '[0, 2]', '[0, 7]', '[4, 7]'],
    answer: 0,
    explain: 'opt(i) ≥ opt(4) = 2 với i > 4; cận trên giữ nguyên 7.',
  },
  {
    q: 'Vì sao mỗi tầng đệ quy chỉ thử tổng O(n) điểm cắt?',
    options: ['Các khoảng thử của những nút cùng tầng chỉ chồng nhau ở đầu mút', 'Mỗi nút thử đúng 1 điểm', 'Vì cây có n tầng', 'Vì dùng deque'],
    answer: 0,
    explain: 'Các khoảng [optl, optr] cùng độ sâu nối tiếp nhau, tổng độ dài ≤ n + số nút. Có log n tầng: O(n log n) mỗi lớp t.',
  },
  {
    q: 'cost(l, r) = (r − l + 1)·(a_l + ... + a_r) với a_i ≥ 0. Bất đẳng thức tứ giác cost(a,c) + cost(b,d) ≤ cost(a,d) + cost(b,c) (a ≤ b ≤ c ≤ d) đúng vì?',
    options: ['Hiệu hai vế bằng x·Z + z·X ≥ 0 (x, z là độ dài, X, Z là tổng hai phần rìa)', 'cost luôn tăng', 'Vì a_i nguyên', 'Không đúng'],
    answer: 0,
    explain: 'Chia [a, d] thành ba phần rìa trái, giữa, rìa phải rồi khai triển: các số hạng giữa triệt tiêu, còn lại x·Z + z·X.',
  },
];

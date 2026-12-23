import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'mask = 1011 (nhị phân, bit 0 ở bên phải). Tập thành phố đã đi (đánh số từ 1)?',
    options: ['{1, 2, 4}', '{1, 3, 4}', '{2, 3, 4}', '{1, 2, 3}'],
    answer: 0,
    explain: 'Bit 0, 1, 3 bật: thành phố 1, 2, 4.',
  },
  {
    q: 'Vì sao duyệt mask tăng dần là đủ?',
    options: ['mask bỏ bớt bit j luôn nhỏ hơn mask', 'Vì mask lẻ', 'Vì số thành phố ít', 'Phải duyệt theo số bit bật'],
    answer: 0,
    explain: 'mask ^ (1 << j) tắt một bit nên nhỏ hơn mask, đã được tính trước.',
  },
  {
    q: 'Bảng dp có bao nhiêu ô với n = 16?',
    options: ['2¹⁶ · 16 ≈ 10⁶', '16! ≈ 2·10¹³', '16²', '2¹⁶'],
    answer: 0,
    explain: 'Mỗi cặp (tập, đỉnh cuối) một ô. Vét cạn hoán vị cần 15! hành trình.',
  },
  {
    q: 'Bài phân công n người n việc (mỗi người một việc, tổng chi phí nhỏ nhất) dùng trạng thái nào?',
    options: ['dp[mask] với mask là tập việc đã giao cho popcount(mask) người đầu', 'dp[mask][j] như người du lịch', 'dp[i][j] không cần mask', 'Tham lam theo chi phí nhỏ nhất'],
    answer: 0,
    explain: 'Người thứ k = popcount(mask) nhận việc tiếp theo, nên không cần lưu "đỉnh cuối". O(2ⁿ · n).',
  },
];

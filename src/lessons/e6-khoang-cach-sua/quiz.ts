import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Khoảng cách chỉnh sửa giữa "cat" và "cut"?',
    options: ['1', '2', '0', '3'],
    answer: 0,
    explain: 'Thay a bằng u.',
  },
  {
    q: 'Trong bảng, đi từ ô (i − 1, j) xuống ô (i, j) ứng với phép nào?',
    options: ['Xóa s[i]', 'Chèn t[j]', 'Thay s[i] bằng t[j]', 'Giữ nguyên'],
    answer: 0,
    explain: 'Từ "s[1..i−1] → t[1..j]" thêm việc xóa s[i] được "s[1..i] → t[1..j]".',
  },
  {
    q: 'dp[0][j] bằng bao nhiêu?',
    options: ['j', '0', '1', 'vô cực'],
    answer: 0,
    explain: 'Biến xâu rỗng thành j ký tự cần đúng j phép chèn.',
  },
  {
    q: 'Nếu chỉ cho phép chèn và xóa (không thay), khoảng cách bằng gì?',
    options: ['n + m − 2·LCS(s, t)', 'n + m − LCS', 'max(n, m) − LCS', 'LCS'],
    answer: 0,
    explain: 'Giữ lại LCS, xóa các ký tự còn lại của s, chèn các ký tự còn lại của t.',
  },
];

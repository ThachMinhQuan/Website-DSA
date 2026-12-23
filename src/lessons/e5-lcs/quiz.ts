import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'LCS của "AXYB" và "AYXB" dài bao nhiêu?',
    options: ['3', '2', '4', '1'],
    answer: 0,
    explain: 'Ví dụ "AXB" hoặc "AYB". Không thể lấy cả X và Y vì thứ tự ngược nhau.',
  },
  {
    q: 's[i] ≠ t[j], ô trên = 3, ô trái = 4, ô chéo = 3. dp[i][j] = ?',
    options: ['4', '3', '5', '7'],
    answer: 0,
    explain: 'Không khớp: max(trên, trái) = 4.',
  },
  {
    q: 'Hàng 0 và cột 0 của bảng nghĩa là gì?',
    options: ['Một trong hai xâu rỗng, LCS = 0', 'Ký tự đầu tiên của mỗi xâu', 'Chưa tính', 'Vô cực'],
    answer: 0,
    explain: 'Đây là trường hợp cơ sở, giúp công thức dùng được ngay cho i = 1, j = 1.',
  },
  {
    q: 'Chỉ cần độ dài LCS (không cần in xâu). Bộ nhớ có thể giảm còn bao nhiêu?',
    options: ['O(m): chỉ giữ hai hàng', 'O(1)', 'O(n·m), không giảm được', 'O(log n)'],
    answer: 0,
    explain: 'Hàng i chỉ cần hàng i − 1. Nhưng muốn truy vết thì cần cả bảng (hoặc kỹ thuật Hirschberg).',
  },
];

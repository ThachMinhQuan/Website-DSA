import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Đi từ A(0, 0) tới B(4, 0) rồi tới C(1, −3). Tại B rẽ hướng nào?',
    options: ['Rẽ phải', 'Rẽ trái', 'Đi thẳng', 'Quay đầu'],
    answer: 0,
    explain: 'u = (4, 0), v = (−3, −3). u×v = 4·(−3) − 0·(−3) = −12 < 0: rẽ phải.',
  },
  {
    q: 'ccw(A, B, C) = (B − A)×(C − A). Biểu thức nào cho cùng dấu?',
    options: ['(B − A)×(C − B)', '(C − A)×(B − A)', '(A − B)×(C − A)', '(B − A)·(C − A)'],
    answer: 0,
    explain: '(B − A)×(C − B) = (B − A)×(C − A) − (B − A)×(B − A) = (B − A)×(C − A), vì u×u = 0. Hai lựa chọn kế tiếp đổi dấu; lựa chọn cuối là tích vô hướng.',
  },
  {
    q: 'u×v = 0 và u, v khác 0. Cần thêm gì để biết đi thẳng hay quay đầu?',
    options: ['Dấu của u·v', 'Độ dài |u| và |v|', 'Không cần gì, luôn là đi thẳng', 'Tính góc bằng atan2'],
    answer: 0,
    explain: 'Cùng phương thì hoặc cùng chiều (u·v > 0) hoặc ngược chiều (u·v < 0).',
  },
  {
    q: 'Đa giác lồi duyệt theo thứ tự ngược chiều kim đồng hồ. Tại mỗi đỉnh, hướng rẽ là gì?',
    options: ['Luôn rẽ trái', 'Luôn rẽ phải', 'Xen kẽ trái, phải', 'Tuỳ đa giác'],
    answer: 0,
    explain: 'Đi ngược chiều kim đồng hồ quanh miền lồi thì miền luôn ở bên trái và mọi đỉnh đều rẽ trái. Đây là cách kiểm tra đa giác lồi và nền tảng của bao lồi (K7).',
  },
];

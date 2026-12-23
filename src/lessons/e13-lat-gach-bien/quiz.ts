import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Bảng 2 × 2 trống có bao nhiêu cách lát?',
    options: ['2', '1', '3', '4'],
    answer: 0,
    explain: 'Hai gạch ngang hoặc hai gạch dọc.',
  },
  {
    q: 'Đường biên khi đang xét ô (r, c) gồm những ô nào?',
    options: ['Ô cột c + 1 ở các hàng trên r, và ô cột c ở các hàng từ r trở xuống', 'Cả cột c', 'Cả cột c + 1', 'Các ô đã lát'],
    answer: 0,
    explain: 'Đó là đúng những ô chưa xét mà có thể đã bị các viên gạch trước phủ, nên chúng tạo thành một đường bậc thang.',
  },
  {
    q: 'Vì sao một bảng có số ô trống lẻ cho 0 cách?',
    options: ['Mỗi viên gạch phủ đúng 2 ô', 'Vì mask có m bit', 'Vì bảng phải vuông', 'Không đúng, vẫn có thể có cách'],
    answer: 0,
    explain: 'Tổng số ô được phủ là chẵn.',
  },
  {
    q: 'Độ phức tạp với m = 10, n = 300?',
    options: ['m·n·2^m ≈ 3·10⁶', '2^(m·n)', 'm·n', '(m·n)²'],
    answer: 0,
    explain: 'Mỗi ô duyệt 2^m biên, mỗi biên O(1) chuyển trạng thái.',
  },
];

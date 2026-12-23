import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Đồ thị vô hướng liên thông (theo cạnh) có chu trình Euler khi nào?',
    options: ['Mọi đỉnh bậc chẵn', 'Đúng hai đỉnh bậc lẻ', 'Mọi đỉnh bậc lẻ', 'Số cạnh chẵn'],
    answer: 0,
    explain: 'Khép kín thì mỗi lần vào một đỉnh lại có một lần ra, bậc luôn chẵn. Có đúng 2 đỉnh lẻ thì chỉ có đường (không khép kín).',
  },
  {
    q: 'Đồ thị có hướng có chu trình Euler khi nào (cạnh liên thông)?',
    options: ['Mọi đỉnh có bậc vào = bậc ra', 'Mọi đỉnh bậc vào chẵn', 'Có một đỉnh nguồn', 'Không có vòng'],
    answer: 0,
    explain: 'Đường Euler có hướng: một đỉnh ra − vào = 1 (đầu), một đỉnh vào − ra = 1 (cuối), còn lại cân bằng.',
  },
  {
    q: 'Vì sao Hierholzer ghi đỉnh vào đường khi lùi (thứ tự ngược) chứ không ghi khi đi tới?',
    options: ['Đỉnh bị kẹt đầu tiên là điểm cuối; các vòng nhánh tìm sau sẽ được chèn đúng chỗ', 'Để tiết kiệm bộ nhớ', 'Cho đẹp', 'Vì ngăn xếp chỉ lấy được từ cuối'],
    answer: 0,
    explain: 'Ghi khi đi tới thì vòng nhánh bị nối vào cuối, sai thứ tự. Ghi khi lùi tự động "khâu" các vòng nhánh vào giữa.',
  },
  {
    q: 'Đường Hamilton khác đường Euler ở điểm nào?',
    options: ['Hamilton qua mỗi ĐỈNH một lần, Euler qua mỗi CẠNH một lần; Hamilton không có tiêu chuẩn dễ kiểm tra', 'Không khác', 'Hamilton dễ hơn', 'Euler chỉ cho đồ thị có hướng'],
    answer: 0,
    explain: 'Euler giải O(n + m); Hamilton là bài NP-khó, xem bài G18.',
  },
];

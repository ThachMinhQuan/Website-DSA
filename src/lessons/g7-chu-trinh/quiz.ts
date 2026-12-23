import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Trong DFS ba màu, đỉnh xám là gì?',
    options: ['Đỉnh đã vào nhưng chưa ra, đang nằm trên đường đi hiện tại', 'Đỉnh chưa thăm', 'Đỉnh đã duyệt xong', 'Đỉnh có bậc vào bằng 0'],
    answer: 0,
    explain: 'Đỉnh xám chính là các đỉnh đang trong ngăn xếp: từ gốc đi xuống tới đỉnh hiện tại.',
  },
  {
    q: 'Đồ thị có hướng 1 → 2, 1 → 3, 2 → 3. Dùng "đã thăm thì có vòng" (hai màu) sẽ kết luận gì?',
    options: ['Có vòng (sai), vì cạnh 1 → 3 tới đỉnh 3 đã thăm', 'Không có vòng (đúng)', 'Có vòng (đúng)', 'Lỗi chạy'],
    answer: 0,
    explain: 'Khi xét 1 → 3 thì 3 đã thăm và đã đen, không phải tổ tiên của 1. Cần phân biệt xám và đen.',
  },
  {
    q: 'Với đồ thị vô hướng, cách tìm vòng thay đổi thế nào?',
    options: ['Cạnh tới đỉnh đã thăm khác cha là có vòng; chỉ cần hai màu nhưng phải bỏ qua cạnh về cha', 'Giữ nguyên ba màu, không cần gì thêm', 'Không dùng DFS được', 'Phải dùng BFS'],
    answer: 0,
    explain: 'Vô hướng thì không có cạnh chéo hay xuôi tới đỉnh xong; cạnh về đúng cha thì không tính (đó là chính cạnh vừa đi). Có cạnh lặp thì phải so theo chỉ số cạnh thay vì đỉnh cha.',
  },
  {
    q: 'Độ phức tạp của DFS tìm vòng trên đồ thị n đỉnh, m cạnh (danh sách kề)?',
    options: ['O(n + m)', 'O(n · m)', 'O(n²)', 'O(m log n)'],
    answer: 0,
    explain: 'Mỗi đỉnh vào và ra một lần, mỗi cạnh được xét một lần. Bài mẫu sắp xếp danh sách kề cho tất định nên thêm O(m log m).',
  },
];

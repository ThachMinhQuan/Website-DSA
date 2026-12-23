import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Dãy Euler (ghi đỉnh lúc vào và mỗi lần quay về) của cây n đỉnh dài bao nhiêu?',
    options: ['2n − 1', 'n', '2n', 'n − 1'],
    answer: 0,
    explain: 'Gốc ghi 1 lần lúc vào, và mỗi cạnh làm ghi thêm hai lần (đi xuống con, quay về cha): 1 + 2(n − 1).',
  },
  {
    q: 'Vì sao đỉnh nông nhất giữa first[u] và first[v] là LCA?',
    options: ['Đoạn đó chỉ đi trong cây con của LCA và chắc chắn đi qua LCA khi chuyển từ nhánh chứa u sang nhánh chứa v', 'Vì dãy Euler được sắp tăng', 'Vì LCA luôn đứng đầu đoạn', 'Chỉ đúng với cây nhị phân'],
    answer: 0,
    explain: 'DFS chưa rời LCA trong khoảng đó nên không có đỉnh nông hơn; khi u, v ở hai nhánh khác nhau thì DFS phải quay về LCA để sang nhánh kia.',
  },
  {
    q: 'Bảng thưa trả lời min trên đoạn [l, r] trong O(1) bằng cách nào?',
    options: ['Hai khối dài 2^k phủ kín đoạn (có thể chồng nhau), lấy min hai đáp án', 'Chia đoạn thành log n khối rời nhau', 'Duyệt cả đoạn', 'Tìm kiếm nhị phân'],
    answer: 0,
    explain: 'Min không bị ảnh hưởng khi một phần tử được tính hai lần, nên cho phép chồng nhau. Tổng thì không làm vậy được.',
  },
  {
    q: 'So với nhảy nhị phân (H2), cách này khác gì?',
    options: ['Câu hỏi O(1) thay vì O(log n); nhưng chỉ dùng được khi cây không đổi', 'Tốn ít bộ nhớ hơn hẳn', 'Không cần DFS', 'Tìm được tổ tiên thứ k'],
    answer: 0,
    explain: 'Cả hai lập bảng O(n log n). Bảng thưa trên dãy Euler hỏi nhanh hơn, nhưng không trả lời được câu "tổ tiên thứ k" như bảng up.',
  },
];

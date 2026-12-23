import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Vì sao cần cạnh ngược trong đồ thị dư?',
    options: ['Để có thể rút bớt luồng đã đẩy sai hướng, nếu không thuật toán có thể kẹt dưới mức cực đại', 'Vì đồ thị vô hướng', 'Để BFS chạy nhanh hơn', 'Không cần, chỉ để đẹp'],
    answer: 0,
    explain: 'Ví dụ 2: đường đầu tiên 1→2→3→6 chặn mất lối; phải đi 1→4→3, rút nước 2→3 rồi đi 2→5→6 mới được 2.',
  },
  {
    q: 'Lượng đẩy được trên một đường tăng là?',
    options: ['Sức chứa dư nhỏ nhất trên đường', 'Tổng sức chứa dư', 'Sức chứa lớn nhất', 'Luôn bằng 1'],
    answer: 0,
    explain: 'Nước qua mọi cạnh trên đường nên bị giới hạn bởi cạnh hẹp nhất.',
  },
  {
    q: 'Edmonds-Karp khác Ford-Fulkerson "thường" ở đâu?',
    options: ['Luôn chọn đường tăng ít cạnh nhất bằng BFS, nên số lượt bị chặn bởi O(n · m) không phụ thuộc sức chứa', 'Dùng DFS', 'Không dùng cạnh ngược', 'Chỉ chạy với sức chứa 1'],
    answer: 0,
    explain: 'DFS tuỳ ý có thể cần số lượt cỡ giá trị luồng (rất lớn); BFS cho chặn O(n · m) lượt.',
  },
  {
    q: 'Khi BFS không tới được n nữa thì?',
    options: ['Luồng hiện tại là cực đại; các đỉnh BFS tới được tạo phía nguồn của một lát cắt nhỏ nhất', 'Phải BFS lại từ n', 'Đẩy thêm 1 đơn vị', 'Đồ thị không liên thông nên đáp án 0'],
    answer: 0,
    explain: 'Định lý luồng cực đại – lát cắt cực tiểu; H17 dùng chính tập đỉnh này để in lát cắt.',
  },
];

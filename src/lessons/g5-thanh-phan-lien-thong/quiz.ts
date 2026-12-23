import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Đồ thị n đỉnh có k thành phần liên thông. Cần thêm ít nhất bao nhiêu cạnh để liên thông?',
    options: ['k − 1', 'k', 'n − k', 'n − 1'],
    answer: 0,
    explain: 'Mỗi cạnh mới nối được nhiều nhất hai thành phần thành một; nối lần lượt thành phần 1 với 2, 3, …, k là đủ.',
  },
  {
    q: 'Đồ thị n đỉnh, m cạnh, k thành phần. Điều nào luôn đúng?',
    options: ['m ≥ n − k', 'm ≤ n − k', 'm = n − k', 'k ≤ m'],
    answer: 0,
    explain: 'Mỗi thành phần c đỉnh cần ít nhất c − 1 cạnh; cộng lại được n − k.',
  },
  {
    q: 'Có cần đi DFS đúng thứ tự (như G2) để tô thành phần không?',
    options: ['Không: thứ tự lấy khỏi ngăn xếp hay hàng đợi không ảnh hưởng tập đỉnh được tô', 'Có, nếu không sẽ tô sai', 'Chỉ đúng với BFS', 'Chỉ đúng với cây'],
    answer: 0,
    explain: 'Mọi cách loang đều dừng khi đã tô đúng tập đỉnh tới được từ s.',
  },
  {
    q: 'Nếu các cạnh được thêm dần và sau mỗi lần thêm phải trả lời số thành phần, nên dùng gì?',
    options: ['DSU (F11): mỗi lần nối thành công giảm số thành phần 1', 'Chạy lại DFS sau mỗi cạnh', 'BFS từ đỉnh 1', 'Ma trận kề'],
    answer: 0,
    explain: 'Chạy lại DFS mất O(n + m) mỗi lần; DSU gần như O(1).',
  },
];

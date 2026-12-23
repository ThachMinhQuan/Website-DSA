import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Đồ thị phân lớp trong một pha Dinic gồm những cạnh nào?',
    options: ['Cạnh dư còn sức chứa đi từ lớp d sang đúng lớp d + 1', 'Mọi cạnh dư', 'Chỉ cạnh xuôi ban đầu', 'Cạnh nối hai đỉnh cùng lớp'],
    answer: 0,
    explain: 'Chỉ đi lớp d → d + 1 nên mọi đường s → t trong pha đều là đường tăng ngắn nhất.',
  },
  {
    q: 'Luồng chặn (blocking flow) của một pha là gì?',
    options: ['Luồng trên đồ thị phân lớp mà sau đó mọi đường s → t trong đồ thị phân lớp đều có cạnh đã đầy', 'Luồng cực đại của cả đồ thị', 'Luồng qua đúng một đường', 'Luồng làm mọi cạnh đầy'],
    answer: 0,
    explain: 'Chặn chưa chắc cực đại (có thể cần cạnh ngược), nên phải sang pha sau với BFS mới.',
  },
  {
    q: 'Sau mỗi pha, khoảng cách từ s tới t trên đồ thị dư thay đổi thế nào?',
    options: ['Tăng ít nhất 1, nên có tối đa n − 1 pha', 'Giảm 1', 'Không đổi', 'Có thể tăng hoặc giảm'],
    answer: 0,
    explain: 'Mọi đường ngắn nhất cũ đều bị chặn; đường mới phải dùng cạnh ngược hoặc cạnh chưa có trong đồ thị phân lớp, nên dài hơn.',
  },
  {
    q: 'Con trỏ it[u] và việc gán lớp −1 cho ngõ cụt giúp gì?',
    options: ['Mỗi cạnh bị bỏ qua tối đa một lần mỗi pha, một pha chạy O(n · m)', 'Không giúp gì về tốc độ', 'Giúp BFS chạy nhanh', 'Để tránh tràn số'],
    answer: 0,
    explain: 'Không có chúng, cùng một ngõ cụt có thể bị dò lại rất nhiều lần.',
  },
];

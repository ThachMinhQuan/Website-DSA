import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Một pha của Hopcroft-Karp làm gì?',
    options: ['BFS chia lớp từ mọi hàng trống, rồi DFS theo lớp tìm nhiều đường tăng ngắn nhất (không giao nhau) cùng lúc', 'Tìm đúng một đường tăng bằng DFS', 'Ghép tham lam mọi cạnh', 'Chạy Kuhn cho mọi hàng'],
    answer: 0,
    explain: 'Sau mỗi pha độ dài đường tăng ngắn nhất tăng lên; chỉ có O(√V) pha.',
  },
  {
    q: 'Định lý König nói gì?',
    options: ['Trên đồ thị hai phía, phủ đỉnh nhỏ nhất bằng cặp ghép lớn nhất', 'Mọi đồ thị đều có ghép hoàn hảo', 'Phủ đỉnh nhỏ nhất bằng số đỉnh trừ cặp ghép', 'Chỉ đúng với cây'],
    answer: 0,
    explain: 'Với đồ thị bất kỳ chỉ có phủ ≥ ghép; König khẳng định bằng nhau khi đồ thị hai phía.',
  },
  {
    q: 'Z là tập đỉnh đi tới được từ hàng trống theo đường luân phiên. Phủ đỉnh nhỏ nhất là?',
    options: ['Hàng ngoài Z và cột trong Z', 'Hàng trong Z và cột ngoài Z', 'Mọi đỉnh trong Z', 'Mọi hàng đã ghép'],
    answer: 0,
    explain: 'Cạnh nào cũng có hàng ngoài Z hoặc cột trong Z; mỗi cạnh ghép góp đúng một đỉnh vào phủ.',
  },
  {
    q: 'Vì sao DFS trong pha gán lớp vô cực cho hàng thất bại?',
    options: ['Từ hàng đó không còn tới được cột trống trong pha này; không ghé lại giúp mỗi pha chạy O(m)', 'Để kết thúc thuật toán', 'Để đánh dấu hàng đã ghép', 'Không cần thiết, chỉ cho đẹp'],
    answer: 0,
    explain: 'Cùng với con trỏ it[u], mỗi cạnh chỉ được duyệt một lần mỗi pha.',
  },
];

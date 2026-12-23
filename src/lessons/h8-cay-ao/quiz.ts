import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Cây ảo của k đỉnh khoá có tối đa bao nhiêu đỉnh?',
    options: ['2k − 1', 'k', 'n', 'k²'],
    answer: 0,
    explain: 'k đỉnh khoá cộng k − 1 LCA của các cặp kề nhau theo tin.',
  },
  {
    q: 'Vì sao chỉ cần LCA của các cặp kề nhau theo tin, không cần mọi cặp?',
    options: ['LCA của hai đỉnh khoá bất kỳ luôn bằng LCA của một cặp kề nhau nào đó giữa chúng theo tin', 'Vì các cặp xa nhau không có LCA', 'Đây là gần đúng', 'Vì k nhỏ'],
    answer: 0,
    explain: 'Với tin(a) < tin(b), LCA(a, b) là đỉnh nông nhất trong các LCA(x_i, x_{i+1}) với x nằm giữa a và b theo tin.',
  },
  {
    q: 'Cạnh ảo có c đỉnh khoá phía dưới góp bao nhiêu vào tổng khoảng cách mọi cặp?',
    options: ['độ dài × c × (k − c)', 'độ dài × c', 'độ dài × k', 'c × (k − c)'],
    answer: 0,
    explain: 'Mỗi cặp một đầu dưới, một đầu trên cạnh đều đi qua cạnh đó đúng một lần.',
  },
  {
    q: 'Vì sao không duyệt cả cây n đỉnh cho mỗi câu hỏi?',
    options: ['Tổng q · n có thể tới 10^5 · 5·10^4; cây ảo chỉ tốn O(k log k) mỗi câu', 'Vì DFS bị tràn ngăn xếp', 'Vì cây thay đổi sau mỗi câu', 'Không có lý do'],
    answer: 0,
    explain: 'Cây ảo nén các đường không rẽ nhánh thành một cạnh, giữ đúng thông tin cần cho câu hỏi.',
  },
];

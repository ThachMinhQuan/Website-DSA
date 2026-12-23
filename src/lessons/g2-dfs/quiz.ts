import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Đồ thị có hướng có chu trình khi và chỉ khi DFS gặp loại cạnh nào?',
    options: ['Cạnh ngược', 'Cạnh xuôi', 'Cạnh chéo', 'Cạnh cây'],
    answer: 0,
    explain: 'Cạnh ngược u → v với v là tổ tiên: đường cây v ⇝ u cộng cạnh này thành chu trình. Ngược lại, có chu trình thì DFS chắc chắn gặp một cạnh ngược.',
  },
  {
    q: 'u là tổ tiên của v trong cây DFS khi và chỉ khi?',
    options: ['tin[u] < tin[v] và tout[v] < tout[u]', 'tin[u] < tin[v]', 'tout[u] < tout[v]', 'u < v'],
    answer: 0,
    explain: 'Khoảng [tin, tout] của hậu duệ nằm lồng trong khoảng của tổ tiên.',
  },
  {
    q: 'Đồ thị vô hướng: DFS có thể gặp những loại cạnh nào?',
    options: ['Chỉ cạnh cây và cạnh ngược', 'Cả bốn loại', 'Chỉ cạnh cây', 'Cạnh cây và cạnh chéo'],
    answer: 0,
    explain: 'Một cạnh chéo u – v vô hướng sẽ đã được đi từ v khi v còn mở, nên nó thành cạnh cây.',
  },
  {
    q: 'Vì sao bài này dùng ngăn xếp tự quản lý thay cho đệ quy?',
    options: ['Đồ thị có thể là một đường dài 2·10^5 đỉnh, đệ quy sâu như vậy dễ tràn ngăn xếp', 'Đệ quy cho kết quả khác', 'Đệ quy không phân loại được cạnh', 'Để chạy song song'],
    answer: 0,
    explain: 'Hai cách cho cùng thứ tự thăm; khác biệt chỉ ở chỗ bộ nhớ lời gọi hàm có giới hạn.',
  },
];

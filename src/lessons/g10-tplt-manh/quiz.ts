import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Hai đỉnh u, v cùng thành phần liên thông mạnh khi nào?',
    options: ['Có đường u ⇝ v và có đường v ⇝ u', 'Có cạnh u → v', 'Có đường u ⇝ v hoặc v ⇝ u', 'Cùng cây DFS'],
    answer: 0,
    explain: 'Phải đi được cả hai chiều. Quan hệ này là quan hệ tương đương nên chia đỉnh thành các nhóm rời nhau.',
  },
  {
    q: 'Đồ thị co (mỗi thành phần thành một đỉnh) luôn là…',
    options: ['DAG (không có vòng)', 'cây', 'đồ thị đầy đủ', 'đồ thị liên thông mạnh'],
    answer: 0,
    explain: 'Nếu các thành phần tạo vòng thì mọi đỉnh trong các thành phần đó đi được tới nhau, mâu thuẫn với việc chúng là các thành phần khác nhau.',
  },
  {
    q: 'Thứ tự Tarjan tách ra các thành phần là…',
    options: ['ngược thứ tự tô pô của đồ thị co', 'đúng thứ tự tô pô', 'theo số đỉnh tăng dần', 'ngẫu nhiên'],
    answer: 0,
    explain: 'Một thành phần chỉ được tách khi mọi thành phần nó đi tới đã tách xong, nên các "bồn" (không cạnh ra) ra trước.',
  },
  {
    q: 'Kosaraju khác Tarjan ở điểm nào?',
    options: ['Hai lần DFS: lần 1 lấy thứ tự ra, lần 2 trên đồ thị đảo cạnh theo thứ tự ra giảm dần', 'Dùng BFS', 'Không dùng được với đồ thị có hướng', 'Chậm hơn: O(n · m)'],
    answer: 0,
    explain: 'Cả hai đều O(n + m). Kosaraju dễ nhớ hơn nhưng cần đồ thị đảo; Tarjan một lần DFS nhưng cần num/low.',
  },
];

import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Cây n = 10, ans[p] = 30, cây con của v (con của p) có 4 đỉnh. ans[v] = ?',
    options: ['32', '26', '36', '28'],
    answer: 0,
    explain: '30 − 4 + (10 − 4) = 32.',
  },
  {
    q: 'Cách ngây thơ (BFS từ mọi đỉnh) tốn bao nhiêu với n = 2·10⁵?',
    options: ['O(n²) = 4·10¹⁰, quá chậm', 'O(n log n)', 'O(n)', 'O(n³)'],
    answer: 0,
    explain: 'Đổi gốc chỉ cần hai lượt O(n).',
  },
  {
    q: 'Lượt xuống phải đi theo thứ tự nào?',
    options: ['Cha trước con (xuôi thứ tự BFS)', 'Con trước cha', 'Tùy ý', 'Theo số hiệu đỉnh'],
    answer: 0,
    explain: 'ans[v] cần ans[cha] đã có.',
  },
  {
    q: 'Đỉnh có tổng khoảng cách nhỏ nhất gọi là gì?',
    options: ['Trọng tâm (centroid) của cây', 'Gốc', 'Lá', 'Tâm đường kính luôn trùng'],
    answer: 0,
    explain: 'Tổng khoảng cách nhỏ nhất đạt tại trọng tâm, nơi mọi nhánh có ≤ n/2 đỉnh.',
  },
];

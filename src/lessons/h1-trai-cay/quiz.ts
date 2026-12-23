import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Sau DFS đánh số tin, tout, đỉnh u thuộc cây con của v khi nào?',
    options: ['tin[v] ≤ tin[u] ≤ tout[v]', 'tin[u] ≤ tin[v]', 'tout[u] ≤ tout[v]', 'u > v'],
    answer: 0,
    explain: 'Cây con của v được đánh số liên tiếp từ tin[v] tới tout[v]. Đây cũng là cách kiểm tra "v là tổ tiên của u" trong O(1).',
  },
  {
    q: 'Cây con của v có bao nhiêu đỉnh?',
    options: ['tout[v] − tin[v] + 1', 'tout[v] − tin[v]', 'tin[v]', 'Bằng độ sâu của v'],
    answer: 0,
    explain: 'Đoạn [tin, tout] chứa đúng các đỉnh của cây con, mỗi đỉnh một ô.',
  },
  {
    q: 'Vì sao viết DFS không đệ quy trong bài này?',
    options: ['Cây có thể là một đường dài 10^5 đỉnh: đệ quy sâu dễ tràn ngăn xếp (nhất là Python)', 'Vì không đệ quy thì nhanh hơn 10 lần', 'Vì đệ quy không đánh số được tout', 'Vì đề cấm đệ quy'],
    answer: 0,
    explain: 'Python mặc định giới hạn 1000 tầng; C++ trên một số trình chấm cũng chỉ có ngăn xếp vài MB.',
  },
  {
    q: 'Muốn "cộng x cho mọi người trong nhóm v" và "hỏi điểm một người", dùng gì trên mảng đã trải?',
    options: ['Mảng hiệu trên Fenwick: cộng x ở tin[v], trừ x ở tout[v] + 1; điểm một người là tổng tiền tố', 'Phải duyệt cả cây con', 'Cây con không còn liên tiếp nên không làm được', 'Sắp xếp lại mảng'],
    answer: 0,
    explain: 'Cập nhật đoạn, hỏi điểm: Fenwick trên mảng hiệu (bài B10, F13).',
  },
];

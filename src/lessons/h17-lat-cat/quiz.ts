import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Lát cắt (S, T) trên đồ thị có hướng có sức chứa bằng?',
    options: ['Tổng sức chứa các cạnh đi từ S sang T (không tính cạnh T → S)', 'Tổng mọi cạnh nối S và T theo cả hai chiều', 'Số cạnh từ S sang T', 'Sức chứa lớn nhất từ S sang T'],
    answer: 0,
    explain: 'Chặn đường từ s tới t chỉ cần đóng cạnh đi ra khỏi S; cạnh đi vào S không giúp đi tới t.',
  },
  {
    q: 'Sau khi chạy xong luồng cực đại, lấy S thế nào?',
    options: ['Các đỉnh BFS/DFS tới được từ s trên đồ thị dư', 'Các đỉnh có luồng đi qua', 'Nửa số đỉnh gần s nhất', 'Các đỉnh mà mọi cạnh ra đều đầy'],
    answer: 0,
    explain: 'Cạnh S → T khi đó đều đầy và cạnh T → S đều rỗng, nên sức chứa lát cắt bằng đúng luồng.',
  },
  {
    q: 'Vì sao không cạnh T → S nào mang luồng khi đã hết đường tăng?',
    options: ['Nếu có thì cạnh ngược của nó còn dư, BFS đã đi từ S sang được đỉnh trong T', 'Vì đồ thị không có chu trình', 'Vì luồng luôn đi từ s', 'Có thể có, không ảnh hưởng'],
    answer: 0,
    explain: 'Luồng f > 0 trên v → u (v ∈ T, u ∈ S) cho cạnh ngược u → v còn f: BFS đi qua được, mâu thuẫn.',
  },
  {
    q: 'Muốn chặn bằng cách bỏ đỉnh (không phải cạnh), mỗi đỉnh tốn c[v], thì làm gì?',
    options: ['Tách v thành v_vào → v_ra sức chứa c[v], các cạnh cũ sức chứa vô hạn, rồi tìm lát cắt', 'Giữ nguyên, lấy lát cắt cạnh', 'Dùng BFS', 'Không làm được bằng luồng'],
    answer: 0,
    explain: 'Lát cắt nhỏ nhất khi đó chỉ cắt các cạnh v_vào → v_ra, tức là bỏ đỉnh v.',
  },
];

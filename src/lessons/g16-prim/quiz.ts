import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'best[v] trong Prim là gì?',
    options: ['Chi phí cạnh rẻ nhất nối v với phần cây đã có', 'Khoảng cách ngắn nhất từ 1 tới v', 'Tổng chi phí cây khi v vào', 'Bậc của v'],
    answer: 0,
    explain: 'Đây là khác biệt duy nhất so với Dijkstra: Dijkstra dùng d[u] + w, Prim chỉ dùng w.',
  },
  {
    q: 'Vì sao Prim đúng?',
    options: ['Mỗi bước chọn cạnh nhẹ nhất qua lát cắt (cây hiện tại, phần còn lại)', 'Vì giống Dijkstra', 'Vì duyệt BFS', 'Vì cạnh được sắp xếp trước'],
    answer: 0,
    explain: 'Tính chất lát cắt bảo đảm cạnh nhẹ nhất qua lát cắt thuộc một cây khung nhỏ nhất.',
  },
  {
    q: 'Đồ thị dày, n = 5000, m ≈ n². Bản Prim nào nhanh hơn?',
    options: ['Bản mảng O(n²): mỗi bước quét tìm best nhỏ nhất', 'Bản heap O(m log m)', 'Kruskal', 'Như nhau'],
    answer: 0,
    explain: 'm log m ≈ 25·10⁶ · 25 ≫ n² = 25·10⁶. Với đồ thị dày, bỏ heap đi lại nhanh hơn.',
  },
  {
    q: 'Đồ thị không liên thông thì Prim từ đỉnh 1 cho kết quả gì?',
    options: ['Cây khung nhỏ nhất của thành phần chứa 1; số đỉnh vào cây < n', 'Lỗi chạy', 'Cây khung của cả đồ thị', 'Lặp vô hạn'],
    answer: 0,
    explain: 'Heap rỗng trước khi đủ n đỉnh. Muốn rừng khung nhỏ nhất thì chạy lại từ mỗi đỉnh chưa vào cây.',
  },
];

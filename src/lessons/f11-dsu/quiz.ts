import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Chỉ nối theo cỡ (không nén đường), cây DSU n nút sâu nhất bao nhiêu?',
    options: ['O(log n)', 'O(n)', 'O(1)', 'O(√n)'],
    answer: 0,
    explain: 'Một nút sâu thêm 1 chỉ khi cây chứa nó là cây nhỏ hơn, tức nhóm của nó ít nhất gấp đôi. Gấp đôi được tối đa log2 n lần.',
  },
  {
    q: 'Muốn biết u và v có cùng nhóm, so sánh gì?',
    options: ['find(u) == find(v)', 'par[u] == par[v]', 'sz[u] == sz[v]', 'u == v'],
    answer: 0,
    explain: 'par chỉ là cha trực tiếp; hai nút cùng nhóm có thể có cha khác nhau. Đại diện là gốc.',
  },
  {
    q: 'DSU làm được việc nào sau đây một cách trực tiếp?',
    options: ['Nối hai nhóm', 'Tách một nhóm làm hai', 'Xoá một cạnh đã nối', 'Liệt kê nhóm theo thứ tự sắp'],
    answer: 0,
    explain: 'DSU chỉ gộp. Muốn huỷ thao tác cần DSU có quay lui (F21), không nén đường.',
  },
  {
    q: 'Thêm cạnh (u, v) vào đồ thị vô hướng. Khi nào cạnh này tạo chu trình?',
    options: ['Khi find(u) == find(v) trước khi nối', 'Khi u và v kề nhau', 'Khi sz lớn hơn 2', 'Không bao giờ'],
    answer: 0,
    explain: 'u và v đã liên thông nên có sẵn một đường đi; thêm cạnh khép thành chu trình. Đó là ý của thuật toán Kruskal.',
  },
];

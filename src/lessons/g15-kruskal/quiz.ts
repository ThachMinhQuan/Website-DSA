import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Cây khung của đồ thị liên thông n đỉnh có bao nhiêu cạnh?',
    options: ['n − 1', 'n', 'm', 'n(n − 1)/2'],
    answer: 0,
    explain: 'Cây n đỉnh luôn có n − 1 cạnh: liên thông và không có chu trình.',
  },
  {
    q: 'Kruskal bỏ cạnh u – v khi nào?',
    options: ['Khi u và v đã cùng nhóm (cùng gốc DSU)', 'Khi chi phí lớn hơn cạnh trước', 'Khi u hoặc v đã có bậc ≥ 2', 'Không bao giờ bỏ'],
    answer: 0,
    explain: 'Cùng nhóm nghĩa là đã có đường nối u, v bằng các cạnh đã chọn; thêm cạnh sẽ tạo chu trình.',
  },
  {
    q: 'Có nhiều cạnh chi phí bằng nhau. Tổng chi phí cây khung nhỏ nhất…',
    options: ['luôn như nhau, dù có thể có nhiều cây khung nhỏ nhất khác nhau', 'phụ thuộc thứ tự xét cạnh', 'không xác định', 'luôn có duy nhất một cây'],
    answer: 0,
    explain: 'Các cây khung nhỏ nhất có thể khác tập cạnh nhưng cùng tổng. Nếu mọi chi phí khác nhau thì cây khung nhỏ nhất là duy nhất.',
  },
  {
    q: 'Phần tốn thời gian nhất của Kruskal là gì?',
    options: ['Sắp xếp cạnh: O(m log m)', 'Các thao tác DSU', 'Đọc dữ liệu', 'Cộng tổng'],
    answer: 0,
    explain: 'DSU có nén đường và hợp theo kích thước gần như O(1) mỗi thao tác (α(n)).',
  },
];

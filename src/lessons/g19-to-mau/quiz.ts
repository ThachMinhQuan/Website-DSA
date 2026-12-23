import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Tô tham lam (mỗi đỉnh lấy màu nhỏ nhất chưa bị láng giềng dùng) có luôn dùng ít màu nhất không?',
    options: ['Không: tuỳ thứ tự đỉnh, có đồ thị hai phía bị tô tới 3 màu hoặc hơn', 'Có, luôn tối ưu', 'Có, nếu đồ thị liên thông', 'Chỉ sai khi có chu trình lẻ'],
    answer: 0,
    explain: 'Ví dụ 1 là vòng 6 đỉnh (hai phía) nhưng tham lam theo thứ tự 1..6 dùng 3 màu. Tham lam chỉ đảm bảo không quá (bậc lớn nhất + 1) màu.',
  },
  {
    q: 'Đồ thị cần đúng 2 màu khi nào?',
    options: ['Có ít nhất một cạnh và không có chu trình lẻ (đồ thị hai phía)', 'Khi là cây', 'Khi mọi đỉnh có bậc chẵn', 'Khi n chẵn'],
    answer: 0,
    explain: 'Hai màu ⇔ hai phía ⇔ không có chu trình lẻ (bài G6). Kiểm tra bằng BFS trong O(n + m).',
  },
  {
    q: 'Đồ thị phẳng liên thông có V đỉnh, E cạnh, F miền (kể cả miền ngoài). Công thức Euler là gì?',
    options: ['V − E + F = 2', 'V + E − F = 2', 'V − E + F = 0', 'E = 3V − 6'],
    answer: 0,
    explain: 'Từ V − E + F = 2 và mỗi miền có ít nhất 3 cạnh bao quanh suy ra E ≤ 3V − 6 (khi V ≥ 3), nên luôn có đỉnh bậc ≤ 5.',
  },
  {
    q: 'Vì sao quay lui chỉ cho đỉnh v dùng màu ≤ (màu lớn nhất đã dùng) + 1?',
    options: ['Đổi tên các màu không làm cách tô sai đi; ta chỉ xét cách đặt tên theo thứ tự xuất hiện', 'Để tô nhanh hơn nhưng có thể mất lời giải', 'Vì đồ thị phẳng chỉ cần 4 màu', 'Vì đỉnh v có ít láng giềng'],
    answer: 0,
    explain: 'Mọi cách tô đều đổi tên được thành dạng màu mới xuất hiện theo thứ tự 1, 2, 3, ..., và cách mới không lớn hơn theo từ điển. Cắt bỏ các bản sao chỉ khác tên màu.',
  },
];

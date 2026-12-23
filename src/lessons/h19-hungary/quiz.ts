import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Thế vị u[i], v[j] trong Hungary luôn thoả điều kiện nào?',
    options: ['a[i][j] − u[i] − v[j] ≥ 0 với mọi ô (chi phí rút gọn không âm)', 'u[i] + v[j] = a[i][j] với mọi ô', 'u và v luôn không âm', 'Tổng u bằng tổng v'],
    answer: 0,
    explain: 'Nhờ đó tổng u + tổng v là chặn dưới của mọi cách giao; cặp ghép toàn cạnh chặt đạt đúng chặn dưới này.',
  },
  {
    q: 'Vì sao cách giao chỉ gồm cạnh chặt (rút gọn 0) là tối ưu?',
    options: ['Tổng chi phí của nó = Σu + Σv, mà mọi cách giao khác đều ≥ Σu + Σv', 'Vì chi phí rút gọn nhỏ', 'Vì nó được tìm sau cùng', 'Chưa chắc tối ưu'],
    answer: 0,
    explain: 'Với cách giao bất kỳ, tổng a = Σ(rút gọn) + Σu + Σv ≥ Σu + Σv; dấu bằng khi mọi ô được chọn có rút gọn 0.',
  },
  {
    q: 'Ví dụ 2: tham lam chọn ô nhỏ nhất trước (thợ 1 → việc 1, chi phí 1) cho tổng bao nhiêu?',
    options: ['13 (1 + 9 + 3), trong khi tối ưu là 7', '7', '5', '11'],
    answer: 0,
    explain: 'Thợ 2 chỉ rẻ ở việc 1; giao việc 1 cho thợ 1 làm thợ 2 phải nhận việc 9. Hungary đảo lại: 1 → 2, 2 → 1, 3 → 3.',
  },
  {
    q: 'Độ phức tạp của cài đặt dùng minv/way là?',
    options: ['O(n³): n thợ, mỗi thợ tối đa n lần mở rộng, mỗi lần O(n)', 'O(n⁴)', 'O(n² log n)', 'O(n!)'],
    answer: 0,
    explain: 'minv giúp mỗi lần tìm delta chỉ O(n) thay vì O(n²).',
  },
];

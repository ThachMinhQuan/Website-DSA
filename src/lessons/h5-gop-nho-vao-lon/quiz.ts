import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Vì sao mỗi màu chỉ bị chuyển tối đa log₂ n lần?',
    options: ['Mỗi lần bị chuyển, màu đó rơi vào tập có cỡ ít nhất gấp đôi tập cũ, mà cỡ không vượt n', 'Vì cây có độ sâu log n', 'Vì set có thao tác O(log n)', 'Vì mỗi đỉnh có tối đa 2 con'],
    answer: 0,
    explain: 'Tập nhỏ có cỡ a ≤ b; sau khi gộp, tập chứa phần tử có cỡ a + b ≥ 2a. Gấp đôi được tối đa log₂ n lần.',
  },
  {
    q: 'Nếu luôn đổ tập của con vào tập của cha (không so cỡ), cây nào chạy chậm nhất?',
    options: ['Một đường dài với các màu khác nhau, gốc ở một đầu', 'Hình sao', 'Cây nhị phân đầy đủ', 'Cây chỉ có 2 đỉnh'],
    answer: 0,
    explain: 'Đổ từ đáy lên: tập lớn dần bị chép lại ở mỗi tầng, tổng 1 + 2 + ... + n = O(n²).',
  },
  {
    q: 'Đổi chỗ hai std::set trong C++ tốn bao nhiêu?',
    options: ['O(1): chỉ đổi con trỏ bên trong', 'O(n)', 'O(n log n)', 'Không đổi chỗ được'],
    answer: 0,
    explain: 'swap của các vùng chứa STL chỉ hoán đổi phần quản lý, không chép phần tử. Python cũng chỉ đổi tham chiếu.',
  },
  {
    q: 'Bài nào giải được bằng gộp nhỏ vào lớn?',
    options: ['Với mỗi đỉnh, màu xuất hiện nhiều nhất trong cây con', 'Đường đi ngắn nhất từ gốc', 'Tô màu đồ thị ít màu nhất', 'Sắp xếp tô-pô'],
    answer: 0,
    explain: 'Giữ map màu → số lần và giá trị tốt nhất; gộp map nhỏ vào map lớn, cập nhật khi chèn.',
  },
];

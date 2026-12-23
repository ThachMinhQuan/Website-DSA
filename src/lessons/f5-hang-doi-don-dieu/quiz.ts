import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Deque min chứa các giá trị 2, 5, 7 (từ đầu). Thêm 4. Deque mới?',
    options: ['2, 4', '2, 5, 7, 4', '4', '2, 4, 5, 7'],
    answer: 0,
    explain: 'Bỏ ở cuối các giá trị ≥ 4: 7 rồi 5. Dừng ở 2 < 4, thêm 4.',
  },
  {
    q: 'Phần tử nào bị bỏ ở ĐẦU deque?',
    options: ['Phần tử đã ra khỏi cửa sổ (hết hạn)', 'Phần tử lớn nhất', 'Phần tử vừa thêm', 'Phần tử vô ích'],
    answer: 0,
    explain: 'Đầu là phần tử cũ nhất còn lại; khi chỉ số của nó ≤ i − k thì nó đã ở ngoài cửa sổ.',
  },
  {
    q: 'Vì sao deque min luôn tăng dần từ đầu tới cuối?',
    options: ['Trước khi thêm a[i], mọi phần tử ≥ a[i] ở cuối đã bị bỏ', 'Vì dãy a tăng dần', 'Vì sắp xếp sau mỗi lần thêm', 'Không nhất thiết'],
    answer: 0,
    explain: 'Sau vòng bỏ, cuối deque < a[i], thêm a[i] vào vẫn giữ thứ tự tăng.',
  },
  {
    q: 'Nếu giữ một multiset các phần tử trong cửa sổ thì độ phức tạp là?',
    options: ['O(n log k)', 'O(n)', 'O(n·k)', 'O(k log n)'],
    answer: 0,
    explain: 'Mỗi bước thêm và xoá một phần tử O(log k). Deque đơn điệu bớt được thừa số log.',
  },
];

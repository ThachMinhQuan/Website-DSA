import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Một tập việc làm kịp hạn được khi nào?',
    options: ['Xếp theo hạn tăng dần, việc thứ i (đếm từ 1) có hạn ≥ i', 'Tổng hạn ≥ số việc', 'Mọi việc có hạn ≥ 1', 'Hạn lớn nhất ≥ số việc'],
    answer: 0,
    explain: 'Việc thứ i xong lúc i, nên cần hạn ≥ i. Xếp theo hạn tăng dần là cách xếp tốt nhất để kiểm tra.',
  },
  {
    q: 'Heap đang chứa thưởng 4, 9, 6 (ba việc, hạn đều ≤ 3). Việc mới hạn 3, thưởng 5. Sau bước này heap chứa gì?',
    options: ['5, 6, 9', '4, 5, 6, 9', '4, 6, 9', '4, 5, 9'],
    answer: 0,
    explain: 'Thêm 5 được 4 việc > 3 nên bỏ việc thưởng ít nhất là 4.',
  },
  {
    q: 'Vì sao phải xét việc theo hạn tăng dần?',
    options: ['Để khi xét hạn d, mọi việc đã chọn đều có hạn ≤ d, điều kiện chỉ còn "số việc ≤ d"', 'Để heap nhỏ hơn', 'Để in theo thứ tự', 'Không cần, thứ tự nào cũng được'],
    answer: 0,
    explain: 'Nhờ thứ tự này, kiểm tra hợp lệ chỉ là so kích thước heap với d.',
  },
  {
    q: 'Độ phức tạp của thuật toán?',
    options: ['O(n log n)', 'O(n)', 'O(n²)', 'O(n · max d)'],
    answer: 0,
    explain: 'Sắp xếp và mỗi việc vào/ra heap tối đa một lần, mỗi lần O(log n).',
  },
];

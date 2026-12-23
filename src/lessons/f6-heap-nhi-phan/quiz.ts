import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Trong heap đánh số từ 1, cha của ô 11 là ô nào?',
    options: ['5', '6', '22', '10'],
    answer: 0,
    explain: 'Cha của i là i / 2 (chia nguyên): 11 / 2 = 5.',
  },
  {
    q: 'Heap có n phần tử cao bao nhiêu tầng?',
    options: ['khoảng log₂ n', 'n', '√n', 'n / 2'],
    answer: 0,
    explain: 'Cây nhị phân đầy đủ: mỗi tầng gấp đôi tầng trên. Vun lên/xuống đi tối đa chừng đó bước.',
  },
  {
    q: 'Vì sao khi lấy gốc lại đưa phần tử CUỐI lên gốc?',
    options: ['Để cây vẫn đầy đủ (không lỗ hổng), chỉ phải sửa thứ tự', 'Vì phần tử cuối là lớn nhất', 'Vì phần tử cuối là nhỏ thứ hai', 'Ngẫu nhiên'],
    answer: 0,
    explain: 'Bỏ ô cuối thì hình dạng vẫn đầy đủ; thứ tự cha ≤ con chỉ sai ở gốc, vun xuống sửa lại.',
  },
  {
    q: 'priority_queue<int> trong C++ mặc định là?',
    options: ['Max-heap: top() là lớn nhất', 'Min-heap', 'Sắp xếp tăng', 'Không có thứ tự'],
    answer: 0,
    explain: 'Muốn min-heap: priority_queue<int, vector<int>, greater<int>>. heapq của Python thì là min-heap.',
  },
];

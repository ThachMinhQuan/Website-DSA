import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Tích [[1, 2], [3, 4]] · [[5, 6], [7, 8]] có ô hàng 0, cột 1 bằng bao nhiêu?',
    options: ['22', '12', '19', '50'],
    answer: 0,
    explain: 'Hàng 0 của ma trận trái (1, 2) nhân cột 1 của ma trận phải (6, 8): 1·6 + 2·8 = 22.',
  },
  {
    q: 'Với a[n] = 3a[n−1] + 5a[n−2], ma trận chuyển T (để (a[n], a[n−1]) = T·(a[n−1], a[n−2])) là gì?',
    options: ['[[3, 5], [1, 0]]', '[[5, 3], [1, 0]]', '[[3, 5], [0, 1]]', '[[1, 0], [3, 5]]'],
    answer: 0,
    explain: 'Hàng 0 cho a[n] = 3a[n−1] + 5a[n−2]; hàng 1 cho a[n−1] = 1·a[n−1] + 0·a[n−2].',
  },
  {
    q: 'k = 10, n = 10^18. Lũy thừa ma trận tốn khoảng bao nhiêu phép nhân số?',
    options: ['1,2·10^5', '10^18', '6·10^4', '10^3'],
    answer: 0,
    explain: 'Khoảng 2·60 = 120 phép nhân ma trận (mỗi bit một bình phương, cộng tối đa một phép nhân vào kết quả), mỗi phép k³ = 1000 phép nhân số.',
  },
  {
    q: 'Ma trận nói chung có A·B ≠ B·A. Vậy trong hàm power có viết res = base · res thay cho res = res · base được không?',
    options: [
      'Viết được: res và base đều là lũy thừa của cùng T nên giao hoán với nhau',
      'Không được, kết quả sẽ sai',
      'Chỉ được khi k = 2',
      'Chỉ được khi T đối xứng',
    ],
    answer: 0,
    explain: 'T^a · T^b = T^(a+b) = T^b · T^a. Tính không giao hoán chỉ gây lỗi khi nhân các ma trận "khác loại".',
  },
];

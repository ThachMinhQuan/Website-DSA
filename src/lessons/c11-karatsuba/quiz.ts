import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Chia đôi mỗi số và làm bốn phép nhân con thì T(n) = 4T(n/2) + O(n). Độ phức tạp là?',
    options: ['O(n²), không nhanh hơn nhân tay', 'O(n log n)', 'O(n^1.585)', 'O(n)'],
    answer: 0,
    explain: 'Số lá của cây là 4^(log₂ n) = n². Chỉ khi giảm còn ba phép nhân con mới được 3^(log₂ n) = n^1.585.',
  },
  {
    q: '12 · 34 bằng Karatsuba với k = 1: a1 = 1, a0 = 2, b1 = 3, b0 = 4. z1 = ?',
    options: ['10', '21', '8', '3'],
    answer: 0,
    explain: 'z0 = 8, z2 = 3, (1 + 2)(3 + 4) = 21, z1 = 21 − 8 − 3 = 10 = 1·4 + 2·3. Tích = 3·100 + 10·10 + 8 = 408.',
  },
  {
    q: 'Vì sao code để các hệ số lớn hơn 9 trong lúc đệ quy mà không xử lý nhớ ngay?',
    options: [
      'Nhân đa thức không cần nhớ; nhớ một lần ở cuối đơn giản và vẫn đúng',
      'Vì xử lý nhớ làm sai Karatsuba',
      'Vì hệ số luôn nhỏ hơn 10',
      'Để tiết kiệm bộ nhớ',
    ],
    answer: 0,
    explain: 'Giá trị của đa thức tại 10 không đổi dù hệ số chưa chuẩn hóa. Hệ số tối đa cỡ n · 18 · 18, vừa long long.',
  },
  {
    q: 'Tại sao dưới ngưỡng (32 chữ số) code chuyển sang nhân tay?',
    options: ['Với n nhỏ, chi phí cắt mảng và cộng trừ của Karatsuba lớn hơn phần tiết kiệm được', 'Karatsuba sai với số nhỏ', 'Vì đệ quy quá sâu', 'Để kết quả có đúng số chữ số'],
    answer: 0,
    explain: 'Karatsuba có hằng số lớn hơn; ngưỡng chỉ ảnh hưởng tốc độ, không ảnh hưởng tính đúng.',
  },
];

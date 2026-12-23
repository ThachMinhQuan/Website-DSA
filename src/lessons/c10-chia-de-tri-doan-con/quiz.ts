import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Công thức thời gian của thuật toán là T(n) = 2T(n/2) + O(n). Kết quả là gì?',
    options: ['O(n log n)', 'O(n)', 'O(n²)', 'O(log n)'],
    answer: 0,
    explain: 'Mỗi tầng của cây tốn tổng O(n) (hai vòng quét), có log n tầng.',
  },
  {
    q: 'Vì sao đoạn vắt qua giữa tốt nhất bằng (hậu tố tốt nhất của nửa trái) + (tiền tố tốt nhất của nửa phải)?',
    options: [
      'Đoạn vắt qua giữa = một hậu tố của nửa trái nối một tiền tố của nửa phải, và hai phần chọn độc lập',
      'Vì hai nửa có độ dài bằng nhau',
      'Vì tổng lớn nhất luôn chứa phần tử giữa',
      'Chỉ đúng khi mọi số dương',
    ],
    answer: 0,
    explain: 'Tổng của đoạn [i, j] với i ≤ m < j là tổng [i, m] cộng tổng [m + 1, j]; tối đa từng phần riêng.',
  },
  {
    q: 'Mảng toàn số âm -3 -1 -4. Đáp án là gì?',
    options: ['-1', '0', '-8', '-3'],
    answer: 0,
    explain: 'Đoạn con phải khác rỗng nên lấy phần tử lớn nhất. Khởi tạo bằng 0 thay vì -∞ sẽ in sai 0.',
  },
  {
    q: 'Với n = 2·10^5 và |a_i| ≤ 10^9, kiểu int có đủ không?',
    options: ['Không, tổng có thể tới 2·10^14, cần long long', 'Đủ, vì mỗi số ≤ 10^9', 'Đủ nếu dùng unsigned', 'Chỉ cần long long cho kết quả cuối'],
    answer: 0,
    explain: 'Biến cộng dồn s trong vòng quét cũng có thể vượt 2^31, nên mọi tổng đều phải là long long.',
  },
];

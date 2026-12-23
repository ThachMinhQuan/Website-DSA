import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'K = 5, head = 3, sz = 4. Phần tử cuối nằm ở ô nào?',
    options: ['1', '6', '2', '4'],
    answer: 0,
    explain: '(3 + 4 − 1) mod 5 = 6 mod 5 = 1.',
  },
  {
    q: 'Vì sao không dời các phần tử về đầu mảng sau khi lấy ra?',
    options: ['Chỉ cần tiến head; dời cả mảng tốn O(n) mỗi lần', 'Để giữ thứ tự', 'Vì không được phép sửa mảng', 'Vì head luôn bằng 0'],
    answer: 0,
    explain: 'Hàng đợi vòng để các ô trống ở đầu được dùng lại khi đuôi quay vòng.',
  },
  {
    q: 'Trong C++, vì sao viết (head − 1 + K) % K mà không viết (head − 1) % K?',
    options: ['Với head = 0, (−1) % K ra −1 trong C++', 'Để nhanh hơn', 'Vì K có thể âm', 'Hai cách như nhau'],
    answer: 0,
    explain: 'Phép % của C++ giữ dấu số bị chia. Python thì (−1) % K = K − 1 nên viết thẳng được.',
  },
  {
    q: 'Chỉ có head và tail (không có sz), head == tail nghĩa là gì?',
    options: ['Không phân biệt được rỗng hay đầy, cần thêm sz hoặc chừa một ô', 'Luôn là rỗng', 'Luôn là đầy', 'Lỗi chương trình'],
    answer: 0,
    explain: 'Đây là lý do code giữ sz. Cách khác: chỉ cho chứa K − 1 phần tử.',
  },
];

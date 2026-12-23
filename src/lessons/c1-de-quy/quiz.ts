import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Gọi fact(4). Lúc fact(0) đang chạy, ngăn xếp có bao nhiêu khung của hàm fact?',
    options: ['5: fact(4), fact(3), fact(2), fact(1), fact(0)', '1', '4', '0'],
    answer: 0,
    explain: 'Mỗi lời gọi chưa trả về vẫn nằm trên ngăn xếp, chờ con trả về. Độ sâu bằng n + 1.',
  },
  {
    q: 'fib(5) đệ quy thường gọi fib(2) bao nhiêu lần?',
    options: ['3 lần', '1 lần', '2 lần', '5 lần'],
    answer: 0,
    explain: 'fib(5) → fib(4), fib(3); fib(4) → fib(3), fib(2); mỗi fib(3) → fib(2). Tổng: 1 + 2 = 3 lần. Số lần gọi fib(k) chính là một số Fibonacci.',
  },
  {
    q: 'Hàm đệ quy nào dưới đây sẽ chạy mãi (tràn ngăn xếp) với n = 3?',
    options: [
      'int g(int n) { return n * g(n - 1); }',
      'int g(int n) { if (n == 0) return 1; return n * g(n - 1); }',
      'int g(int n) { if (n <= 1) return n; return g(n - 1) + g(n - 2); }',
      'int g(int n) { return n; }',
    ],
    answer: 0,
    explain: 'Không có điểm dừng: g(3) → g(2) → g(1) → g(0) → g(−1) → … cho tới khi hết bộ nhớ ngăn xếp.',
  },
  {
    q: 'Vì sao fib có nhớ chỉ cần O(n) lời gọi?',
    options: [
      'Mỗi fib(k) chỉ thật sự tính một lần; các lần gọi sau trả ngay giá trị đã lưu',
      'Vì bảng nhớ làm phép cộng nhanh hơn',
      'Vì chỉ gọi fib(n − 1), bỏ fib(n − 2)',
      'Vì máy tự tối ưu',
    ],
    answer: 0,
    explain: 'Có n − 1 giá trị cần tính, mỗi giá trị gây ra 2 lời gọi con: khoảng 2n lời gọi. Đây là ý tưởng của quy hoạch động (nhóm E).',
  },
];

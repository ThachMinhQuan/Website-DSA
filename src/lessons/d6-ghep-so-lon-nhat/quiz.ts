import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'So "3" và "30": số nào đứng trước?',
    options: ['"3", vì 330 > 303', '"30", vì 30 > 3', '"30", vì "30" > "3" theo từ điển', 'Thứ tự nào cũng được'],
    answer: 0,
    explain: 'Phải so kết quả ghép, không so bản thân hai số.',
  },
  {
    q: 'Dãy 10, 2. Số lớn nhất ghép được?',
    options: ['210', '102', '1020', '201'],
    answer: 0,
    explain: '"2"+"10" = 210 > "10"+"2" = 102.',
  },
  {
    q: 'Lập luận đổi chỗ chứng minh điều gì?',
    options: [
      'Nếu hai số kề nhau x, y có y+x > x+y thì đổi chỗ chúng làm kết quả lớn hơn, nên cách xếp tối ưu không có cặp kề "sai thứ tự"',
      'Sắp xếp luôn đúng với mọi phép so sánh',
      'Chỉ cần đổi chỗ số lớn nhất lên đầu',
      'Không cần chứng minh',
    ],
    answer: 0,
    explain: 'Đây là kỹ thuật chứng minh tham lam phổ biến: xét một cặp kề và so hai cách đặt.',
  },
  {
    q: 'Vì sao phải kiểm tra a[0] == "0" sau khi sắp?',
    options: ['Nếu mọi số là 0 thì ghép ra "000", phải in "0"', 'Để tránh chia cho 0', 'Vì sort bỏ qua số 0', 'Không cần'],
    answer: 0,
    explain: 'Số lớn nhất đứng đầu; nó là 0 thì cả dãy là 0.',
  },
];

import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Hai việc: X (a = 4, b = 1), Y (a = 1, b = 4). Làm theo thứ tự nào, xong lúc mấy giờ?',
    options: ['Y rồi X, xong lúc 6', 'X rồi Y, xong lúc 6', 'X rồi Y, xong lúc 9', 'Y rồi X, xong lúc 9'],
    answer: 0,
    explain: 'Y trước: máy 1 xong Y lúc 1, máy 2 chạy Y 1→5; máy 1 xong X lúc 5, máy 2 chạy X 5→6. X trước thì xong lúc 9.',
  },
  {
    q: 'Máy 2 rảnh lúc 10, việc tiếp theo xong máy 1 lúc 13, b = 4. Việc này xong máy 2 lúc nào?',
    options: ['17', '14', '27', '18'],
    answer: 0,
    explain: 'Bắt đầu max(10, 13) = 13, xong 13 + 4 = 17.',
  },
  {
    q: 'Vì sao nhóm a > b được xếp theo b giảm dần?',
    options: ['Việc cuối cùng chạy một mình trên máy 2; để nó có b nhỏ thì máy 2 kết thúc sớm', 'Để máy 1 rảnh sớm', 'Vì sort mặc định giảm dần', 'Không quan trọng'],
    answer: 0,
    explain: 'Đây là nhóm đối xứng với nhóm đầu: đảo ngược thời gian thì vai trò a, b đổi cho nhau.',
  },
  {
    q: 'Quy tắc Johnson so hai việc i, j kề nhau thế nào để biết i nên trước j?',
    options: ['min(a_i, b_j) ≤ min(a_j, b_i)', 'a_i ≤ a_j', 'b_i ≥ b_j', 'a_i + b_i ≤ a_j + b_j'],
    answer: 0,
    explain: 'Đây là điều kiện rút ra từ lập luận đổi chỗ hai việc kề nhau; chia hai nhóm là cách cài đặt gọn của nó.',
  },
];

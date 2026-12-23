import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Hoán vị kế tiếp của 1 3 5 4 2 là gì?',
    options: ['1 4 2 3 5', '1 4 5 3 2', '1 3 5 2 4', '1 5 4 3 2'],
    answer: 0,
    explain: 'i ở số 3 (đuôi 5 4 2 giảm). Số nhỏ nhất trong đuôi lớn hơn 3 là 4: đổi được 1 4 5 3 2, đảo đuôi thành 1 4 2 3 5.',
  },
  {
    q: 'Có bao nhiêu hoán vị của 1..n, và hoán vị cuối cùng theo thứ tự từ điển trông thế nào?',
    options: ['n!, dãy giảm dần n … 1', '2^n, dãy toàn 1', 'n², dãy tăng dần', 'n!, dãy tăng dần'],
    answer: 0,
    explain: 'Có n! hoán vị. Hoán vị đầu tăng dần, hoán vị cuối giảm dần.',
  },
  {
    q: 'Vì sao sau khi đổi a[i] với a[j], đuôi vẫn giảm dần?',
    options: [
      'a[j] là số nhỏ nhất lớn hơn a[i], nên a[i] mới đặt vào chỗ j vẫn lớn hơn các số bên phải j và nhỏ hơn các số bên trái j',
      'Vì đảo ngược luôn làm dãy giảm',
      'Vì i và j kề nhau',
      'Không đúng, đuôi có thể lộn xộn',
    ],
    answer: 0,
    explain: 'Bên phải j đều < a[i] (nếu không j đã dừng sớm hơn); bên trái j trong đuôi đều ≥ a[j] > a[i]. Đuôi vẫn giảm, đảo một lần là tăng.',
  },
  {
    q: 'Sinh hoán vị bằng quay lui (mảng đánh dấu used[]) khác gì phương pháp sinh kế tiếp?',
    options: [
      'Quay lui duyệt cây lựa chọn từ đầu, dễ thêm ràng buộc cắt nhánh; sinh kế tiếp đi thẳng từ một hoán vị sang hoán vị sau mà không cần đệ quy',
      'Quay lui cho thứ tự khác',
      'Sinh kế tiếp không liệt kê đủ',
      'Hai cách là một',
    ],
    answer: 0,
    explain: 'Cả hai đều ra n! hoán vị theo thứ tự từ điển. Sinh kế tiếp hợp khi bắt đầu từ một hoán vị cho trước (như bài này); quay lui hợp khi cần cắt nhánh (C6).',
  },
];

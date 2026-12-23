import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'c = 13 món được tách thành những gói nào?',
    options: ['1, 2, 4, 6', '1, 2, 4, 8', '1, 4, 8', '13 gói 1 món'],
    answer: 0,
    explain: '1 + 2 + 4 = 7, còn dư 6 thành gói cuối. Gói 8 sẽ vượt 13.',
  },
  {
    q: 'Với cái túi không giới hạn (mảng dp một chiều), vòng j phải chạy thế nào?',
    options: ['Tăng dần từ w đến W', 'Giảm dần từ W về w', 'Chiều nào cũng được', 'Chỉ j = W'],
    answer: 0,
    explain: 'Tăng dần để dp[j − w] đã có thể chứa món này, cho phép lấy lại.',
  },
  {
    q: 'Vì sao tách 1, 2, 4, ..., phần dư là đủ?',
    options: ['Mọi số món từ 0 đến c là tổng của một tập con các gói', 'Vì lấy nhiều luôn tốt hơn', 'Vì gói lớn rẻ hơn', 'Vì c là lũy thừa của 2'],
    answer: 0,
    explain: 'Các gói 1, 2, ..., 2^(k−1) tạo mọi số đến 2^k − 1; thêm phần dư r thì phủ đến c.',
  },
  {
    q: 'Số gói khi tách c món là khoảng bao nhiêu?',
    options: ['log₂ c', 'c', '√c', 'c / 2'],
    answer: 0,
    explain: 'Kích thước gói gấp đôi mỗi lần, nên có khoảng log₂ c + 1 gói.',
  },
];

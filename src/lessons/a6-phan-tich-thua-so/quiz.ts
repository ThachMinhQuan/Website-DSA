import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Trong bảng spf, spf[45] bằng bao nhiêu?',
    options: ['3', '5', '9', '45'],
    answer: 0,
    explain: '45 = 3² · 5. Ước nguyên tố nhỏ nhất là 3.',
  },
  {
    q: 'Phân tích 72 bằng bảng spf. Dãy giá trị x lần lượt sau mỗi phép chia là gì?',
    options: ['72, 36, 18, 9, 3, 1', '72, 24, 8, 4, 2, 1', '72, 36, 12, 6, 3, 1', '72, 9, 1'],
    answer: 0,
    explain: 'spf[72] = 2: chia 2 ba lần được 36, 18, 9. spf[9] = 3: chia 3 hai lần được 3, 1. 72 = 2³ · 3².',
  },
  {
    q: 'Vì sao trong vòng gạch chỉ gán spf[j] = i khi spf[j] còn bằng 0?',
    options: [
      'Để tiết kiệm bộ nhớ',
      'Vì i duyệt tăng dần, lần gán đầu tiên là ước nguyên tố nhỏ nhất; gán lại sẽ ghi đè bằng số lớn hơn',
      'Để vòng lặp chạy nhanh hơn, kết quả không đổi',
      'Vì spf[j] chỉ được gán một lần trong C++',
    ],
    answer: 1,
    explain: 'Ví dụ 12: gán 2 khi i = 2. Nếu không kiểm tra, khi i = 3 sẽ ghi đè thành 3, sai.',
  },
  {
    q: 'Có 10^6 số cần phân tích, mỗi số ≤ 10^7. Cách nào nhanh hơn?',
    options: ['Thử chia đến √x cho từng số', 'Sàng spf đến 10^7 rồi tra bảng', 'Hai cách như nhau', 'Không cách nào kịp'],
    answer: 1,
    explain: 'Thử chia: tới 10^6 · 1 600 phép chia. Sàng spf: khoảng 2,5·10^7 bước một lần, rồi mỗi số chỉ cần khoảng 23 phép chia (log₂ 10^7).',
  },
];

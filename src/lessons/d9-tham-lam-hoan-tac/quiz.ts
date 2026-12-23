import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Giá 1, 5, 10. Sau ngày 2 đã "mua 1, bán 5" (lời 4). Ngày 3 giá 10, đỉnh heap là vé hoàn tác 5. Lấy vé đó thì lợi nhuận và giao dịch thành gì?',
    options: ['Lời 9: mua ngày 1, bán ngày 3', 'Lời 9: hai giao dịch 1→5 và 5→10', 'Lời 14', 'Lời 4: không đổi'],
    answer: 0,
    explain: '(5 − 1) + (10 − 5) = 10 − 1: ngày 2 không còn giao dịch nào, ngày 1 mua, ngày 3 bán.',
  },
  {
    q: 'Vì sao sau khi bán ở giá p phải đưa p vào heap hai lần?',
    options: [
      'Một vé để hoàn tác lần bán hôm nay, một vé để hôm nay làm ngày mua',
      'Để heap đủ lớn',
      'Vì mỗi ngày bán được hai cổ phiếu',
      'Không cần, một lần là đủ',
    ],
    answer: 0,
    explain: 'Hai vé ứng với hai khả năng tương lai khác nhau của cùng một ngày.',
  },
  {
    q: 'Cách "có lời là bán ngay, không hoàn tác" với giá 1, 5, 10, 10 được bao nhiêu?',
    options: ['4', '9', '14', '13'],
    answer: 0,
    explain: 'Bán 1→5 ngay ngày 2 rồi hết vé rẻ; các ngày giá 10 không còn gì để bán. Đúng phải là 14 (mua 1, 5; bán 10, 10).',
  },
  {
    q: 'Ý tưởng chung của "tham lam có hoàn tác" là gì?',
    options: [
      'Chọn tham lam ngay, nhưng đưa vào heap một lựa chọn "rút lại" có giá trị đúng bằng phần chênh lệch nếu đổi ý',
      'Thử mọi khả năng rồi quay lui',
      'Sắp xếp rồi chọn',
      'Quy hoạch động trên heap',
    ],
    answer: 0,
    explain: 'Nhờ vé hoàn tác, quyết định cũ có thể được sửa sau mà không phải duyệt lại.',
  },
];

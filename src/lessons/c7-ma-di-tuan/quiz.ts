import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Quy tắc Warnsdorff chọn ô kế tiếp như thế nào?',
    options: ['Ô có ít lối ra nhất (ít ô trống mã tới được từ đó)', 'Ô có nhiều lối ra nhất', 'Ô gần tâm bàn cờ nhất', 'Ô có số thứ tự hướng nhỏ nhất'],
    answer: 0,
    explain: 'Ô ít lối ra dễ thành ngõ cụt nếu để lại sau, nên đi tới nó trước.',
  },
  {
    q: 'Bàn 5 × 5, mã xuất phát ở ô (1, 2). Kết quả là gì?',
    options: ['-1, vì n lẻ và r + c lẻ', 'Có hành trình', '-1, vì 5 × 5 không bao giờ có hành trình', 'Phải chạy quay lui mới biết'],
    answer: 0,
    explain: 'Màu cùng (1, 1) có 13 ô, màu kia 12 ô. Hành trình 25 ô xen kẽ màu nên bắt đầu ở màu 13 ô; (1, 2) thuộc màu 12 ô.',
  },
  {
    q: 'Vì sao phải đặt board[r][c] = 0 trước khi trả false?',
    options: ['Để nhánh khác của các lời gọi phía trên còn đi qua được ô này', 'Để in kết quả cho đúng', 'Để tiết kiệm bộ nhớ', 'Không cần, chỉ để code đẹp'],
    answer: 0,
    explain: 'Nếu giữ số cũ, ô bị coi là đã đi trong mọi nhánh sau: bỏ sót hành trình hoặc in bảng sai.',
  },
  {
    q: 'Bàn 4 × 4 có hành trình mã đi tuần không?',
    options: ['Không, với mọi ô xuất phát', 'Có, từ góc', 'Có, từ ô giữa', 'Chỉ khi đi được hành trình khép kín'],
    answer: 0,
    explain: 'Bàn n × n có hành trình khi n = 1 hoặc n ≥ 5. Với n = 2, 3, 4 code thử hết cây rồi in -1.',
  },
];

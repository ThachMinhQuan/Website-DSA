import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Tổng shoelace Σ (x_i·y_(i+1) − x_(i+1)·y_i) ra −30. Diện tích đa giác là?',
    options: ['15, các đỉnh đi cùng chiều kim đồng hồ', '−15', '30', 'Đa giác tự cắt, không tính được'],
    answer: 0,
    explain: 'Tổng là 2 lần diện tích có dấu. Âm nghĩa là thứ tự đỉnh cùng chiều kim đồng hồ; lấy trị tuyệt đối rồi chia 2.',
  },
  {
    q: 'Đoạn từ (1, 2) tới (7, 11) chứa bao nhiêu điểm nguyên kể cả hai đầu?',
    options: ['4', '3', '7', '10'],
    answer: 0,
    explain: 'gcd(6, 9) = 3 nên có 3 + 1 = 4 điểm: (1,2), (3,5), (5,8), (7,11).',
  },
  {
    q: 'Đa giác đơn đỉnh nguyên có S = 10, B = 8. Số điểm nguyên bên trong là?',
    options: ['7', '6', '10', '3'],
    answer: 0,
    explain: 'I = S − B/2 + 1 = 10 − 4 + 1 = 7.',
  },
  {
    q: 'Vì sao diện tích đa giác đỉnh nguyên luôn có dạng k hoặc k + 0,5?',
    options: ['2S là tổng các số nguyên x_i·y_(i+1) − x_(i+1)·y_i', 'Vì mọi cạnh có độ dài nguyên', 'Do định lý Pick yêu cầu', 'Không đúng, S có thể bất kỳ'],
    answer: 0,
    explain: 'Shoelace cho 2S là số nguyên, nên S là bội của 0,5. Vì thế in bằng số nguyên chính xác hơn dùng double.',
  },
];

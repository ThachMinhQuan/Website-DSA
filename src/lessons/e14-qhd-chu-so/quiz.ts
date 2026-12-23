import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'N = 352. Tiền tố "3" đang bám chặn trên. Chữ số tiếp theo được chọn trong khoảng nào?',
    options: ['0..5', '0..9', '0..4', '5..9'],
    answer: 0,
    explain: 'Phải không vượt chữ số thứ hai của N là 5. Chọn 0..4 thì rời chặn trên, chọn 5 thì vẫn bám.',
  },
  {
    q: 'Vì sao chỉ cần một biến tight thay vì cả một mảng cho trạng thái bám?',
    options: ['Chỉ có đúng một tiền tố bằng tiền tố của N', 'Vì K nhỏ', 'Vì N có ít chữ số', 'Vì tight luôn bằng 0'],
    answer: 0,
    explain: 'Tiền tố bám là duy nhất: chính các chữ số đầu của N.',
  },
  {
    q: 'Đếm trong [A, B] được quy về gì?',
    options: ['dem(B) − dem(A − 1)', 'dem(B) − dem(A)', 'dem(B − A)', 'dem(B) + dem(A)'],
    answer: 0,
    explain: 'dem(N) đếm trong [0, N]. Trừ dem(A) sẽ bỏ mất chính A.',
  },
  {
    q: 'Các số ít chữ số hơn N (như 7 khi N = 352) được đếm ở đâu?',
    options: ['Như số có chữ số 0 ở đầu (007), nằm trong nhánh tự do', 'Không được đếm', 'Phải đếm riêng', 'Chỉ khi K = 1'],
    answer: 0,
    explain: 'Chữ số 0 ở đầu không đổi tổng chữ số, nên 007 và 7 giống nhau.',
  },
];

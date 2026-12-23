import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Số 1011 ở cơ số 2 có giá trị thập phân là bao nhiêu?',
    options: ['9', '11', '13', '1011'],
    answer: 1,
    explain: '1·8 + 0·4 + 1·2 + 1·1 = 11. Theo Horner: 0 → 1 → 2 → 5 → 11.',
  },
  {
    q: 'Số 100 (thập phân) viết ở cơ số 3 là gì?',
    options: ['1021', '10021', '10201', '12010'],
    answer: 2,
    explain: '100 = 33·3 + 1, 33 = 11·3 + 0, 11 = 3·3 + 2, 3 = 1·3 + 0, 1 = 0·3 + 1. Dư theo thứ tự: 1 0 2 0 1, đảo ngược được 10201 (trùng vì đối xứng).',
  },
  {
    q: 'Một số nguyên dương x khi viết ở cơ số 2 có bao nhiêu chữ số?',
    options: ['x', 'x / 2', '⌊log₂ x⌋ + 1', '√x'],
    answer: 2,
    explain: 'Số có k chữ số ở cơ số 2 nằm trong [2^(k−1), 2^k). Vậy k = ⌊log₂ x⌋ + 1. Đó cũng là số vòng lặp chia.',
  },
  {
    q: 'Hàm fromDecimal bỏ dòng "if (x == 0) return \\"0\\";". Điều gì xảy ra với x = 0?',
    options: ['Lặp vô hạn', 'In ra xâu rỗng', 'In ra "0"', 'Lỗi chia cho 0'],
    answer: 1,
    explain: 'Vòng while (x > 0) không chạy lần nào, res rỗng, chương trình in một dòng trống thay vì "0".',
  },
];

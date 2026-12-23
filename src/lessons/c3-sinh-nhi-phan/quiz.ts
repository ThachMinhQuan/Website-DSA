import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Sinh mọi dãy nhị phân độ dài n bằng cây lựa chọn 0/1. Cây có bao nhiêu lá?',
    options: ['2^n', 'n', 'n²', '2n'],
    answer: 0,
    explain: 'Mỗi tầng mỗi nút tách hai nhánh, n tầng: 2^n lá, mỗi lá là một dãy.',
  },
  {
    q: 'Dãy nhị phân 101 ứng với tập con nào của {a, b, c} (bit thứ i bật nghĩa là chọn phần tử thứ i)?',
    options: ['{a, c}', '{b}', '{a, b}', '{c}'],
    answer: 0,
    explain: 'Bit 0 = 1 chọn a, bit 1 = 0 bỏ b, bit 2 = 1 chọn c.',
  },
  {
    q: 'Có bao nhiêu dãy nhị phân độ dài 5 không có hai số 1 liền nhau?',
    options: ['13', '8', '32', '21'],
    answer: 0,
    explain: 'f(n) = f(n−1) (bit cuối 0) + f(n−2) (bit cuối 1 thì bit trước phải 0). f(1) = 2, f(2) = 3, f(3) = 5, f(4) = 8, f(5) = 13.',
  },
  {
    q: 'Vì sao cắt nhánh ngay khi chọn bit tốt hơn sinh hết 2^n dãy rồi lọc?',
    options: [
      'Nhánh bị cắt sớm bỏ luôn cả cây con, nên số nút duyệt ít hơn nhiều',
      'Vì lọc sau sẽ cho kết quả sai',
      'Vì thứ tự in khác',
      'Không có khác biệt',
    ],
    answer: 0,
    explain: 'n = 20: lọc phải sinh 2^20 ≈ 10^6 dãy; cắt nhánh chỉ duyệt khoảng vài chục nghìn nút.',
  },
];

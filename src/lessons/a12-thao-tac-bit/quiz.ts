import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: '13 ^ 6 bằng bao nhiêu (^ là XOR)?',
    options: ['11', '15', '4', '2197'],
    answer: 0,
    explain: '13 = 1101, 6 = 0110. XOR từng bit: 1011 = 11. Không phải 13 mũ 6.',
  },
  {
    q: 'Biểu thức nào kiểm tra x > 0 là lũy thừa của 2?',
    options: ['(x & (x - 1)) == 0', 'x & (x - 1) == 0', '(x | (x - 1)) == 0', '(x ^ 1) == 0'],
    answer: 0,
    explain: 'Lũy thừa của 2 có đúng một bit 1; x & (x − 1) tắt bit đó và còn 0. Thiếu ngoặc thì == được tính trước &.',
  },
  {
    q: 'Trong C++, vì sao 1 << 40 cho kết quả sai?',
    options: [
      'Vì 1 có kiểu int (32 bit), dịch 40 bit là hành vi không xác định',
      'Vì << chỉ dịch được tối đa 31 lần với mọi kiểu',
      'Vì 2^40 lớn hơn long long',
      'Không sai, kết quả là 2^40',
    ],
    answer: 0,
    explain: 'Viết 1LL << 40 để phép dịch thực hiện trên long long.',
  },
  {
    q: 'Có n ≤ 10^6 số, mọi số xuất hiện đúng hai lần trừ một số xuất hiện một lần. Cách tìm số đó với bộ nhớ O(1)?',
    options: ['XOR tất cả các số', 'Cộng tất cả rồi chia 2', 'AND tất cả các số', 'Sắp xếp rồi so hai số liền nhau, bộ nhớ O(1) không làm được'],
    answer: 0,
    explain: 'x ^ x = 0 nên các cặp triệt tiêu nhau, XOR còn lại đúng số xuất hiện một lần. O(n) thời gian, O(1) bộ nhớ.',
  },
];

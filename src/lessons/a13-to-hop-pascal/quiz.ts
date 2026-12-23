import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Có 8 học sinh. Bao nhiêu cách chọn ra 3 em làm lớp trưởng, lớp phó, thủ quỹ (mỗi em một chức)?',
    options: ['56', '336', '512', '24'],
    answer: 1,
    explain: 'Có thứ tự nên là chỉnh hợp A(8, 3) = 8 · 7 · 6 = 336. Nếu chỉ chọn 3 em không phân chức là C(8, 3) = 56.',
  },
  {
    q: 'Hàng 5 của tam giác Pascal (bắt đầu từ hàng 0) là gì?',
    options: ['1 5 10 10 5 1', '1 4 6 4 1', '1 5 10 5 1', '1 6 15 20 15 6 1'],
    answer: 0,
    explain: 'Mỗi ô là tổng hai ô phía trên từ hàng 4 = 1 4 6 4 1: 1, 1+4, 4+6, 6+4, 4+1, 1.',
  },
  {
    q: 'Vì sao không tính C(n, k) mod p bằng (fact[n] / (fact[k] · fact[n−k])) % p?',
    options: [
      'fact[n] đã lấy dư nên không còn chia hết; phép chia nguyên cho kết quả sai',
      'Phép chia chậm hơn phép nhân',
      'Vì C(n, k) luôn nhỏ hơn p',
      'Cách đó đúng, chỉ là dài hơn',
    ],
    answer: 0,
    explain: 'Sau khi lấy dư, fact[n] mod p không còn là bội của mẫu số. Phải nhân với nghịch đảo modulo của mẫu.',
  },
  {
    q: 'Đề cho modulo m = 10^9 (không nguyên tố) và n ≤ 2000. Nên dùng cách nào?',
    options: ['Tam giác Pascal', 'Giai thừa và nghịch đảo bằng Fermat', 'Tính n! chính xác bằng long long', 'Không có cách nào'],
    answer: 0,
    explain: 'Fermat chỉ dùng được khi m nguyên tố (và nghịch đảo phải tồn tại). Pascal chỉ dùng phép cộng, tam giác 2000 hàng có khoảng 2·10^6 ô.',
  },
];

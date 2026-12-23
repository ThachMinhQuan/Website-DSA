import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Trong heap lưu bằng mảng đánh số từ 0, nút ở vị trí 5 có cha và hai con ở đâu?',
    options: ['Cha 2, con 11 và 12', 'Cha 2, con 10 và 11', 'Cha 3, con 11 và 12', 'Cha 2, con 6 và 7'],
    answer: 0,
    explain: 'Cha là ⌊(5 − 1)/2⌋ = 2, con là 2·5 + 1 = 11 và 2·5 + 2 = 12.',
  },
  {
    q: 'Dãy 3 9 2 7 dựng max-heap bằng cách vun từ dưới lên. Kết quả là gì?',
    options: ['9 7 2 3', '9 3 2 7', '9 7 3 2', '2 3 7 9'],
    answer: 0,
    explain: 'Nút cha cuối là 1 (giá trị 9), con 7 nhỏ hơn: giữ. Vun nút 0 (3): con lớn hơn là 9, đổi được 9 3 2 7; tiếp nút 1 (3) có con 7 lớn hơn, đổi được 9 7 2 3.',
  },
  {
    q: 'Vì sao dựng heap từ dưới lên chỉ tốn O(n), không phải O(n log n)?',
    options: [
      'Một nửa số nút là lá, không phải vun; nút ở tầng càng cao càng ít, nên tổng độ dài các lần vun là O(n)',
      'Vì mỗi lần vun luôn dừng sau một bước',
      'Vì không cần so sánh',
      'Thật ra là O(n log n)',
    ],
    answer: 0,
    explain: 'Có khoảng n/4 nút vun tối đa 1 tầng, n/8 nút vun tối đa 2 tầng, … Tổng n·(1/4 + 2/8 + 3/16 + …) = n.',
  },
  {
    q: 'Sắp xếp vun đống có ổn định không?',
    options: ['Không: phép đổi gốc với phần tử cuối đưa các phần tử bằng nhau đi xa', 'Có, luôn ổn định', 'Chỉ ổn định khi n chẵn', 'Ổn định nếu dùng min-heap'],
    answer: 0,
    explain: 'Ví dụ (2, a) (2, b) (1, c): heap gốc là (2, a), đổi về cuối, nên (2, a) đứng sau (2, b) trong kết quả.',
  },
];

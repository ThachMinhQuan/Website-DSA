import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Cần bao nhiêu bước để chuyển 10 đĩa?',
    options: ['1023', '1024', '100', '20'],
    answer: 0,
    explain: 'T(n) = 2^n − 1 = 1024 − 1.',
  },
  {
    q: 'Trong hanoi(n, 1→3, qua 2), lời gọi con đầu tiên là gì?',
    options: ['hanoi(n − 1, 1→2, qua 3)', 'hanoi(n − 1, 1→3, qua 2)', 'hanoi(n − 1, 2→3, qua 1)', 'hanoi(1, 1→3, qua 2)'],
    answer: 0,
    explain: 'Phải dọn n − 1 đĩa ra cọc 2 để giải phóng đĩa lớn nhất; cọc 3 đóng vai trung gian.',
  },
  {
    q: 'Vì sao không thể làm ít hơn 2^n − 1 bước?',
    options: [
      'Đĩa lớn nhất phải đi ít nhất một lần, và trước/sau lần đó n − 1 đĩa kia phải được dời hết hai lần',
      'Vì đệ quy luôn chậm',
      'Vì có 3 cọc',
      'Thực ra có cách nhanh hơn',
    ],
    answer: 0,
    explain: 'Khi đĩa lớn nhất di chuyển, mọi đĩa khác phải nằm trên cọc thứ ba. Vậy cần ≥ T(n−1) + 1 + T(n−1) bước.',
  },
  {
    q: 'Độ sâu ngăn xếp lời gọi tối đa khi giải n đĩa là bao nhiêu?',
    options: ['n + 1', '2^n', 'n / 2', '3'],
    answer: 0,
    explain: 'Mỗi tầng giảm n đi 1, xuống tới hanoi(0). Dù tổng số lời gọi là 2^(n+1) − 1, cùng lúc chỉ có n + 1 khung.',
  },
];

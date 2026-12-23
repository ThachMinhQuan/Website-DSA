import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Có bao nhiêu dãy ngoặc đúng gồm 4 cặp ngoặc?',
    options: ['14', '16', '8', '70'],
    answer: 0,
    explain: 'cat[4] = cat0·cat3 + cat1·cat2 + cat2·cat1 + cat3·cat0 = 5 + 2 + 2 + 5 = 14. Hoặc C(8, 4)/5 = 70/5.',
  },
  {
    q: 'Chia 6 viên kẹo giống nhau cho 3 em, em nào cũng có ít nhất một viên. Có bao nhiêu cách?',
    options: ['10', '28', '20', '7'],
    answer: 0,
    explain: 'Phát trước mỗi em một viên, còn 3 viên chia tự do cho 3 em: C(3 + 2, 2) = 10.',
  },
  {
    q: 'Phương trình x1 + x2 + x3 + x4 = 7 với các xi nguyên không âm có bao nhiêu nghiệm?',
    options: ['120', '35', '84', '210'],
    answer: 0,
    explain: 'Chia 7 viên cho 4 em: C(7 + 3, 3) = C(10, 3) = 120.',
  },
  {
    q: 'Đi trên lưới từ (0, 0) đến (n, n), mỗi bước sang phải hoặc lên trên, không bao giờ vượt lên trên đường chéo y = x. Số đường đi là gì?',
    options: ['Số Catalan cat[n]', 'C(2n, n)', '2^(2n)', 'n!'],
    answer: 0,
    explain: 'Sang phải ứng với "(", lên trên ứng với ")". Không vượt đường chéo nghĩa là mọi tiền tố có số "(" không ít hơn số ")": đúng là dãy ngoặc đúng.',
  },
];

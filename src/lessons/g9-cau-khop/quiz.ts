import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Cạnh cây p – u (p là cha) là cầu khi nào?',
    options: ['low[u] > num[p]', 'low[u] ≥ num[p]', 'low[p] > num[u]', 'num[u] > num[p]'],
    answer: 0,
    explain: 'Cây con u không có cạnh ngược nào tới p hay cao hơn. Nếu low[u] = num[p] thì có cạnh ngược về đúng p: bỏ cạnh p – u vẫn còn đường.',
  },
  {
    q: 'Vì sao gốc cây DFS phải xét riêng?',
    options: ['Gốc không có tổ tiên, điều kiện low[u] ≥ num[gốc] luôn đúng; gốc là khớp chỉ khi có ≥ 2 con', 'Gốc luôn là khớp', 'Gốc không bao giờ là khớp', 'Vì num[gốc] = 0'],
    answer: 0,
    explain: 'Với một con duy nhất, bỏ gốc thì phần còn lại vẫn liên thông. Với ≥ 2 con, các cây con không nối nhau trực tiếp (DFS vô hướng không có cạnh chéo).',
  },
  {
    q: 'Có hai cạnh song song giữa u và v. Cách bỏ qua cạnh về cha nào đúng?',
    options: ['So theo chỉ số cạnh (pe[u]), không so theo đỉnh cha', 'So theo đỉnh cha', 'Cả hai đều đúng', 'Bỏ hết cạnh tới v'],
    answer: 0,
    explain: 'Cạnh song song thứ hai là một cạnh ngược thật, làm u – v không còn là cầu. So theo đỉnh cha sẽ bỏ qua nó.',
  },
  {
    q: 'Một đỉnh khớp có luôn kề với một cầu không?',
    options: ['Không: ví dụ hai tam giác chung một đỉnh', 'Có', 'Có, nếu đồ thị liên thông', 'Chỉ khi là gốc'],
    answer: 0,
    explain: 'Hai tam giác chung đỉnh 3: bỏ 3 thì tách đôi, nhưng mọi cạnh đều nằm trên vòng nên không có cầu.',
  },
];

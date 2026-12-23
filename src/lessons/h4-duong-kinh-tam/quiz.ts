import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Vì sao BFS hai lần tìm được đường kính?',
    options: ['Đỉnh xa nhất tính từ một đỉnh bất kỳ luôn là một đầu của một đường kính', 'Vì BFS lần hai thăm ít đỉnh hơn', 'Chỉ đúng khi cây nhị phân', 'Vì đường kính luôn qua gốc 1'],
    answer: 0,
    explain: 'Có thể chứng minh bằng phản chứng: nếu đỉnh xa nhất a không là đầu đường kính thì ghép đường sẽ được đường dài hơn đường kính.',
  },
  {
    q: 'Đường kính dài D (cạnh). Khoảng cách xa nhất từ tâm tới các đỉnh là bao nhiêu?',
    options: ['⌈D/2⌉', 'D', '⌊D/2⌋ − 1', 'D − 1'],
    answer: 0,
    explain: 'Tâm đứng giữa đường kính, cách hai đầu ⌊D/2⌋ và ⌈D/2⌉; mọi đỉnh khác không thể xa hơn (nếu không đường kính sẽ dài hơn).',
  },
  {
    q: 'Cây n đỉnh có thể có bao nhiêu trọng tâm?',
    options: ['1 hoặc 2 (nếu 2 thì chúng kề nhau)', 'Luôn đúng 1', 'Tối đa n', 'Đúng bằng số tâm'],
    answer: 0,
    explain: 'Hai trọng tâm xảy ra khi n chẵn và có cạnh chia cây thành hai nửa n/2.',
  },
  {
    q: 'Tâm và trọng tâm có luôn trùng nhau không?',
    options: ['Không: tâm theo khoảng cách, trọng tâm theo số đỉnh', 'Có, luôn trùng', 'Chỉ khác khi cây có hai tâm', 'Có nếu n lẻ'],
    answer: 0,
    explain: 'Ví dụ 2: một đường dài gắn vào đỉnh có nhiều lá. Tâm nằm giữa đường dài, trọng tâm ở chỗ đông đỉnh.',
  },
];

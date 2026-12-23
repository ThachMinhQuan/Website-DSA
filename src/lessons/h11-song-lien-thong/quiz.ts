import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Hai cụm (khối song liên thông đỉnh) khác nhau có thể chung nhau tối đa bao nhiêu đỉnh?',
    options: ['1 đỉnh, và đỉnh đó là đỉnh khớp', '0 đỉnh', '2 đỉnh', 'Không giới hạn'],
    answer: 0,
    explain: 'Nếu chung 2 đỉnh thì hợp của hai cụm vẫn chịu được việc gỡ một đỉnh, mâu thuẫn với tính tối đại. Đỉnh chung duy nhất là khớp.',
  },
  {
    q: 'Khi điều kiện low[u] ≥ num[p] đúng, vì sao không lấy p ra khỏi vs?',
    options: ['p có thể còn thuộc cụm phía trên (hoặc cụm của con khác)', 'Vì p là gốc', 'Vì p đã được lấy từ trước', 'Lấy ra cũng được, kết quả như nhau'],
    answer: 0,
    explain: 'p được thêm vào cụm mới nhưng vẫn ở lại vs để còn thuộc cụm chứa cha của p hoặc cụm của con khác.',
  },
  {
    q: 'So với điều kiện đỉnh khớp ở G9, điều kiện cắt cụm ở bài này khác gì với gốc DFS?',
    options: ['Không cần xét riêng gốc: mỗi con của gốc luôn cắt ra một cụm', 'Gốc phải có ít nhất 2 con mới cắt', 'Không bao giờ cắt ở gốc', 'Phải dùng low[u] > num[p]'],
    answer: 0,
    explain: 'Với gốc, low[u] ≥ num[gốc] luôn đúng nên mỗi con của gốc khép một cụm. Gốc là khớp khi và chỉ khi nó thuộc ≥ 2 cụm.',
  },
  {
    q: 'Cây khối–khớp có những loại đỉnh nào?',
    options: ['Một đỉnh cho mỗi cụm và một đỉnh cho mỗi đỉnh khớp; cạnh nối khớp với cụm chứa nó', 'Chỉ các đỉnh khớp', 'Mọi đỉnh của đồ thị gốc', 'Mỗi cầu là một đỉnh'],
    answer: 0,
    explain: 'Đồ thị hai phía cụm – khớp đó là một cây (mỗi thành phần liên thông). Đường giữa hai máy trên cây này cho biết những máy nào bắt buộc phải đi qua.',
  },
];

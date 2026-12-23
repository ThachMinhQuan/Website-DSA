import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Đi từ một đỉnh lên gốc, ta qua tối đa bao nhiêu cạnh nhẹ?',
    options: ['O(log n): mỗi lần qua cạnh nhẹ đi lên, cỡ cây con ít nhất gấp đôi', 'O(√n)', 'O(n)', 'Đúng 1'],
    answer: 0,
    explain: 'Cạnh nhẹ (p, v) có sz[v] ≤ sz[p]/2 (nếu không v đã là con nặng). Cỡ cây con gấp đôi mỗi lần, tối đa log₂ n lần.',
  },
  {
    q: 'Vì sao mỗi chuỗi nặng là một đoạn liên tiếp trên mảng pos?',
    options: ['Đánh số chuỗi liền mạch: đi từ đầu chuỗi theo con nặng, pos tăng 1 mỗi bước', 'Vì BFS đánh số theo tầng', 'Vì chuỗi luôn có 2 đỉnh', 'Không liên tiếp, phải dùng bảng ánh xạ'],
    answer: 0,
    explain: 'Code đánh pos cho cả chuỗi trong một vòng lặp, nên các đỉnh của chuỗi nhận pos liên tiếp, đầu chuỗi nhỏ nhất.',
  },
  {
    q: 'Một câu hỏi đường đi tốn bao nhiêu?',
    options: ['O(log² n): O(log n) đoạn chuỗi, mỗi đoạn hỏi cây phân đoạn O(log n)', 'O(log n)', 'O(n)', 'O(1)'],
    answer: 0,
    explain: 'Đường u–v qua O(log n) cạnh nhẹ ở mỗi phía, mỗi lần tách một đoạn chuỗi.',
  },
  {
    q: 'Trong vòng lặp, khi head[u] ≠ head[v], ta xử lý đỉnh nào?',
    options: ['Đỉnh có đầu chuỗi sâu hơn', 'Đỉnh sâu hơn', 'Đỉnh có số hiệu nhỏ hơn', 'Luôn là u'],
    answer: 0,
    explain: 'Phải so độ sâu của đầu chuỗi: đầu chuỗi sâu hơn chắc chắn không chứa LCA, nên cả đoạn đó nằm trên đường đi.',
  },
];

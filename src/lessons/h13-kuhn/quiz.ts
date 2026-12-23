import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Đường tăng luân phiên là gì?',
    options: ['Đường bắt đầu ở bạn chưa có việc, kết thúc ở việc trống, xen kẽ cạnh chưa ghép và cạnh đã ghép', 'Đường ngắn nhất giữa hai bạn', 'Đường chỉ gồm cạnh đã ghép', 'Chu trình độ dài chẵn'],
    answer: 0,
    explain: 'Đảo vai cạnh trên đường đó (ghép thành không ghép và ngược lại) thì số cặp tăng đúng 1.',
  },
  {
    q: 'Vì sao trong một lượt, mỗi việc chỉ cần xét một lần?',
    options: ['Đã xét mà không tìm được đường tăng thì xét lại cũng thất bại (không có gì thay đổi trong lượt)', 'Vì để tiết kiệm bộ nhớ', 'Sai: phải xét lại nhiều lần', 'Vì đồ thị không có chu trình'],
    answer: 0,
    explain: 'Trong một lượt ghép chưa đổi cho tới khi tìm thấy đường; thất bại ở việc v nghĩa là từ v không tới được việc trống nào chưa xét.',
  },
  {
    q: 'Bạn u không tìm được việc trong lượt của mình. Về sau u có thể được ghép không (trong Kuhn)?',
    options: ['Không: thuật toán không quay lại u, và điều đó vẫn cho kết quả lớn nhất', 'Có, khi một bạn sau giải phóng việc', 'Có, thuật toán chạy lại cho u', 'Tuỳ thứ tự cạnh'],
    answer: 0,
    explain: 'Định lý Berge: lượt của u thất bại thì về sau cũng không có đường tăng từ u. Bỏ qua u không làm mất tối ưu.',
  },
  {
    q: 'Độ phức tạp của Kuhn là?',
    options: ['O(n · m): n lượt, mỗi lượt một DFS O(m)', 'O(m log n)', 'O(n + m)', 'O(n³ · m)'],
    answer: 0,
    explain: 'Mỗi lượt mỗi việc được xét một lần nên duyệt O(m) cạnh. Hopcroft-Karp (H14) giảm xuống O(m √n).',
  },
];

import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Một đồ thị là hai phía khi và chỉ khi?',
    options: ['Không có chu trình độ dài lẻ', 'Không có chu trình', 'Có số đỉnh chẵn', 'Mọi đỉnh có bậc chẵn'],
    answer: 0,
    explain: 'Đi quanh một chu trình, màu đổi ở mỗi cạnh; về chỗ cũ cần số lần đổi chẵn. Ngược lại, không có chu trình lẻ thì tô theo chẵn lẻ khoảng cách luôn hợp lệ.',
  },
  {
    q: 'Mọi cây đều là đồ thị hai phía?',
    options: ['Đúng', 'Sai', 'Chỉ cây nhị phân', 'Chỉ khi số đỉnh chẵn'],
    answer: 0,
    explain: 'Cây không có chu trình nào, nên không có chu trình lẻ.',
  },
  {
    q: 'Đồ thị liên thông, hai phía. Có bao nhiêu cách chia hai đội?',
    options: ['2 (đổi tên hai đội cho nhau)', '1', '2^n', 'Tuỳ số cạnh'],
    answer: 0,
    explain: 'Chọn đội của một đỉnh thì mọi đỉnh khác bị ép. Đề cố định "đỉnh nhỏ nhất ở đội 1" nên đáp án là duy nhất.',
  },
  {
    q: 'Phát hiện cạnh u – v cùng màu trong BFS. Vì sao dist[u] = dist[v]?',
    options: ['Hai đỉnh kề có dist chênh nhau không quá 1, cùng màu thì cùng chẵn lẻ, nên phải bằng nhau', 'Vì u và v cùng thành phần', 'Vì BFS duyệt theo thứ tự tăng', 'Không phải lúc nào cũng bằng'],
    answer: 0,
    explain: 'Nhờ vậy leo đồng thời hai phía là gặp nhau đúng ở tổ tiên chung, hai nửa dài bằng nhau.',
  },
];

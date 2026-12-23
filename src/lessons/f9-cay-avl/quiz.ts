import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Phép xoay giữ nguyên điều gì của cây?',
    options: ['Thứ tự giữa (dãy khoá tăng dần)', 'Chiều cao mọi nút', 'Gốc của cây', 'Thứ tự trước'],
    answer: 0,
    explain: 'Xoay chỉ đổi cha con giữa ba nhóm A < v < B < u < C sao cho thứ tự từ trái sang phải không đổi. Chính vì vậy cây vẫn là BST.',
  },
  {
    q: 'Thêm 10, 30, 20 vào AVL rỗng. Cần xoay thế nào?',
    options: ['Xoay kép: xoay tại 30 rồi tại 10', 'Xoay đơn tại 10', 'Xoay đơn tại 30', 'Không xoay'],
    answer: 0,
    explain: '10 lệch phải, con phải 30 lại lệch trái: gấp khúc. Xoay ở 30 đưa 20 lên, rồi xoay ở 10, được 20 làm gốc.',
  },
  {
    q: 'Sau khi thêm một khoá, có tối đa bao nhiêu nút cần xử lý bằng phép xoay?',
    options: ['Một nút (một lần xoay đơn hoặc kép)', 'Mọi nút trên đường đi', 'Hai nút', 'log n nút'],
    answer: 0,
    explain: 'Sau khi xoay ở nút lệch thấp nhất, chiều cao cây con đó trở lại như trước khi thêm, nên mọi tổ tiên phía trên không đổi.',
  },
  {
    q: 'Vì sao AVL n nút cao O(log n)?',
    options: ['Cây cao h có ít nhất cỡ Fibonacci(h) nút', 'Mọi lá cùng độ sâu', 'Mỗi nút có đúng hai con', 'Do khoá phân biệt'],
    answer: 0,
    explain: 'N(h) = N(h−1) + N(h−2) + 1 là số nút ít nhất; dãy này tăng như Fibonacci (≈ 1,618^h), nên h ≤ khoảng 1,44·log2 n.',
  },
];

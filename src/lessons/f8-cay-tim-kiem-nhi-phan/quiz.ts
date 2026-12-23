import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Thêm lần lượt 1, 2, 3, ..., n vào BST rỗng. Một lần tìm tốn bao nhiêu trong trường hợp xấu nhất?',
    options: ['O(n)', 'O(log n)', 'O(1)', 'O(n log n)'],
    answer: 0,
    explain: 'Mỗi khoá mới lớn nhất nên luôn thành con phải: cây thành một dây dài n. Cây cân bằng (F9) mới giữ được O(log n).',
  },
  {
    q: 'Xoá nút có hai con, khoá nào lên thay vẫn giữ đúng tính chất BST?',
    options: ['Nhỏ nhất của cây con phải (hoặc lớn nhất của cây con trái)', 'Con trái', 'Con phải', 'Khoá bất kỳ trong cây con phải'],
    answer: 0,
    explain: 'Khoá thay phải lớn hơn mọi khoá bên trái và nhỏ hơn mọi khoá còn lại bên phải: chỉ khoá liền sau hoặc liền trước thoả.',
  },
  {
    q: 'Vì sao nút kế tiếp (nhỏ nhất cây con phải) luôn dễ xoá?',
    options: ['Nó không có con trái', 'Nó là lá', 'Nó là gốc', 'Nó không có con phải'],
    answer: 0,
    explain: 'Có con trái thì con đó còn nhỏ hơn, mâu thuẫn với "nhỏ nhất". Nó vẫn có thể có con phải, nên không chắc là lá.',
  },
  {
    q: 'Duyệt thứ tự nào của BST cho dãy khoá tăng dần?',
    options: ['Giữa', 'Trước', 'Sau', 'Theo mức'],
    answer: 0,
    explain: 'Trái, gốc, phải: mọi khoá bên trái nhỏ hơn gốc, mọi khoá bên phải lớn hơn.',
  },
];

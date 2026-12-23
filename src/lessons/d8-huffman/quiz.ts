import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Tần suất 1, 2, 3, 4. Tổng độ dài mã Huffman là bao nhiêu?',
    options: ['19', '20', '18', '21'],
    answer: 0,
    explain: 'Ghép 1+2 = 3 (tổng 3), 3+3 = 6 (tổng 9), 4+6 = 10 (tổng 19).',
  },
  {
    q: 'Vì sao tổng các lần ghép bằng tổng (tần suất · độ dài mã)?',
    options: ['Mỗi lần ghép, mọi ký tự trong cây mới dài thêm 1 bit', 'Vì heap tính sẵn', 'Vì cây cân bằng', 'Chỉ đúng khi tần suất bằng nhau'],
    answer: 0,
    explain: 'Ký tự ở độ sâu d được tính vào đúng d lần ghép.',
  },
  {
    q: 'Mã Huffman có tính chất "không mã nào là tiền tố của mã khác". Điều này cho phép gì?',
    options: ['Giải mã một dãy bit liền nhau mà không cần dấu phân cách', 'Mã ngắn hơn mã cố định trong mọi trường hợp', 'Mã hóa nhanh hơn', 'Không cần lưu cây'],
    answer: 0,
    explain: 'Đọc bit từ gốc đi xuống, gặp lá là xong một ký tự, quay lại gốc.',
  },
  {
    q: 'Tần suất 5, 5, 5, 5, 5, 5, 5, 5 (8 ký tự bằng nhau). Mã Huffman so với mã cố định 3 bit thế nào?',
    options: ['Bằng nhau: mọi mã đều dài 3', 'Huffman ngắn hơn', 'Huffman dài hơn', 'Không so được'],
    answer: 0,
    explain: 'Tần suất đều nhau thì cây Huffman là cây nhị phân đầy đủ, mọi lá ở độ sâu 3.',
  },
];

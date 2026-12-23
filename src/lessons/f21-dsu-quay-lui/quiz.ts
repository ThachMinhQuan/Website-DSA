import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Vì sao DSU có quay lui không dùng nén đường đi?',
    options: ['Nén đổi cha của nhiều đỉnh trong một lần tìm, việc ghi và hoàn tác tất cả làm mất tính rẻ', 'Vì nén làm sai kết quả', 'Vì nén chậm hơn', 'Vì nén cần đệ quy'],
    answer: 0,
    explain: 'Không nén thì mỗi lần nối chỉ đổi một cha và một kích thước: ghi một số là đủ hoàn tác.',
  },
  {
    q: 'Không nén, gộp theo kích thước. Chiều cao cây tối đa với n đỉnh?',
    options: ['khoảng log₂ n', 'n − 1', '√n', '2'],
    answer: 0,
    explain: 'Một đỉnh xuống sâu thêm một tầng chỉ khi cây chứa nó bị gắn vào cây không nhỏ hơn, tức cỡ ít nhất gấp đôi.',
  },
  {
    q: 'Nối 1 2, nối 1 2 lần nữa, rồi huỷ một lần. 1 và 2 còn cùng nhóm không?',
    options: ['Có, vì lệnh huỷ chỉ bỏ ô "không đổi" của lần nối thứ hai', 'Không, vì cạnh 1–2 bị gỡ', 'Tuỳ thứ tự gộp', 'Lỗi vì ngăn xếp rỗng'],
    answer: 0,
    explain: 'Lần nối thứ hai không đổi gì nhưng vẫn đẩy một ô; huỷ lấy đúng ô đó ra.',
  },
  {
    q: 'Huỷ k lần liên tiếp tốn bao nhiêu thời gian?',
    options: ['O(k)', 'O(k log n)', 'O(n)', 'O(k · n)'],
    answer: 0,
    explain: 'Mỗi lần huỷ chỉ là lấy một ô và gán hai giá trị.',
  },
];

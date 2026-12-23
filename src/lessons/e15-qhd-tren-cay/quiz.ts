import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Vì sao cần hai giá trị f0, f1 cho mỗi đỉnh thay vì một?',
    options: ['Cha cần biết con có được chọn hay không để giữ ràng buộc không kề nhau', 'Để tiết kiệm bộ nhớ', 'Vì cây có hai nhánh', 'Một giá trị là đủ'],
    answer: 0,
    explain: 'Nếu chỉ lưu "tốt nhất" thì cha không biết lời giải đó có chọn con hay không.',
  },
  {
    q: 'Đường thẳng 1 - 2 - 3 với trọng số 5, 1, 5. Đáp án?',
    options: ['10', '11', '6', '5'],
    answer: 0,
    explain: 'Chọn 1 và 3.',
  },
  {
    q: 'Vì sao duyệt ngược thứ tự BFS lại đúng?',
    options: ['Trong thứ tự BFS cha đứng trước con, nên đi ngược thì con xong trước cha', 'Vì BFS tìm đường ngắn nhất', 'Vì đỉnh 1 là lá', 'Chỉ đúng với cây nhị phân'],
    answer: 0,
    explain: 'Mỗi đỉnh được thêm vào thứ tự sau cha của nó.',
  },
  {
    q: 'Dùng DFS đệ quy với n = 2·10⁵ trên cây là một đường thẳng có thể gặp vấn đề gì?',
    options: ['Tràn ngăn xếp do đệ quy sâu 2·10⁵ tầng', 'Sai kết quả', 'Chạy O(n²)', 'Không vấn đề gì'],
    answer: 0,
    explain: 'Python giới hạn đệ quy khoảng 1000 tầng, C++ cũng có thể tràn ngăn xếp trên một số trình chấm.',
  },
];

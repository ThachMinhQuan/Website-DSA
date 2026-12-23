import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Đọc từ i và từ j: 3 ký tự đầu bằng nhau, ký tự thứ 4 bên i lớn hơn. Những vị trí nào bị loại?',
    options: ['i, i+1, i+2, i+3', 'Chỉ i', 'i và j', 'j, j+1, j+2, j+3'],
    answer: 0,
    explain: 'Với d = 0..3, đọc từ i + d và từ j + d có cùng phần đầu dài 3 − d rồi đến cặp lệch đó, nên i + d luôn thua j + d.',
  },
  {
    q: 'Vì sao thuật toán chạy O(n)?',
    options: ['Mỗi lần so ký tự bằng nhau làm k tăng, sau đó i hoặc j nhảy thêm k + 1; i + j tăng tối đa 2n', 'Vì k ≤ 1', 'Vì chỉ có 26 chữ cái', 'Vì xâu được nhân đôi'],
    answer: 0,
    explain: 'Tổng số lần so ≤ tổng lượng tăng của i và j (cộng thêm một lần mỗi vòng), mà i, j ≤ n.',
  },
  {
    q: 'Xâu "abab". Cắt ở vị trí nào cho xâu nhỏ nhất (lấy vị trí nhỏ nhất)?',
    options: ['1', '3', '2', 'Cả 1 và 3, in một trong hai đều được'],
    answer: 0,
    explain: 'Vị trí 1 và 3 cùng cho "abab"; đề yêu cầu vị trí nhỏ nhất. Thuật toán dừng khi k = n và lấy min(i, j).',
  },
  {
    q: 'Cách trực tiếp so n cách cắt, mỗi lần so O(n). Với n = 2·10^5 thì sao?',
    options: ['Tới 4·10^10 phép so: quá chậm, cần thuật toán O(n)', 'Đủ nhanh', 'Chỉ chậm khi xâu ngẫu nhiên', 'Không chạy được vì tràn bộ nhớ'],
    answer: 0,
    explain: 'Với xâu gần toàn chữ a, mỗi lần so đều phải đi rất xa trước khi lệch.',
  },
];

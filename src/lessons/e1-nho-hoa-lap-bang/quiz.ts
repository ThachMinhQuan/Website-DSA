import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Bước 1 hoặc 2. Có bao nhiêu cách lên bậc 4?',
    options: ['5', '4', '6', '8'],
    answer: 0,
    explain: 'f = 1, 1, 2, 3, 5: 1111, 112, 121, 211, 22.',
  },
  {
    q: 'Đệ quy thường tính f(n) với bước 1, 2 chậm vì sao?',
    options: ['Cùng một f(i) bị tính lại rất nhiều lần ở các nhánh khác nhau', 'Vì đệ quy luôn chậm hơn vòng lặp', 'Vì phải lấy mod', 'Vì cây gọi quá sâu'],
    answer: 0,
    explain: 'Số lời gọi tăng theo hàm mũ trong khi chỉ có n + 1 bài toán con khác nhau.',
  },
  {
    q: 'Khi lập bảng, phải tính f[i] theo thứ tự nào?',
    options: ['i tăng dần, vì f[i] cần các f[i − s] nhỏ hơn', 'i giảm dần', 'Thứ tự nào cũng được', 'Theo thứ tự các bước s'],
    answer: 0,
    explain: 'Ô cần dùng phải được tính trước. Nhớ hóa tự có thứ tự này nhờ đệ quy.',
  },
  {
    q: 'Với n = 10^5, ưu điểm của lập bảng so với nhớ hóa trong Python/C++ là gì?',
    options: ['Không có đệ quy sâu 10^5 tầng, tránh tràn ngăn xếp', 'Ít phép tính hơn hẳn', 'Không cần mảng', 'Cho kết quả khác'],
    answer: 0,
    explain: 'Cùng O(n·k) phép tính, nhưng nhớ hóa cần độ sâu đệ quy n.',
  },
];

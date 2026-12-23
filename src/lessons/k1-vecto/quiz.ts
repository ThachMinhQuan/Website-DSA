import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'u = (3, −1), v = (2, 6). u·v và u×v bằng?',
    options: ['u·v = 0, u×v = 20', 'u·v = 12, u×v = 16', 'u·v = 0, u×v = −20', 'u·v = 20, u×v = 0'],
    answer: 0,
    explain: 'u·v = 3·2 + (−1)·6 = 0 (vuông góc). u×v = 3·6 − (−1)·2 = 20 > 0: v nằm bên trái u.',
  },
  {
    q: 'u×v < 0 nghĩa là gì?',
    options: ['Quay từ u sang v theo góc nhỏ nhất là quay cùng chiều kim đồng hồ (v bên phải u)', 'Góc giữa u và v là góc tù', 'u và v ngược hướng', 'v dài hơn u'],
    answer: 0,
    explain: 'Dấu tích có hướng chỉ chiều quay, không nói gì về độ lớn góc nhọn hay tù. Góc tù là việc của tích vô hướng.',
  },
  {
    q: 'Vì sao nên xếp loại góc bằng dấu u·v thay vì tính acos(u·v / (|u|·|v|))?',
    options: ['Dấu tính bằng số nguyên chính xác; acos dùng số thực, có sai số ở góc vuông', 'acos chạy chậm hơn O(n)', 'acos không có trong C++', 'Hai cách luôn cho cùng kết quả nên chọn cách nào cũng được'],
    answer: 0,
    explain: 'Với toạ độ nguyên, u·v là số nguyên tính đúng tuyệt đối. Qua sqrt và acos, góc vuông có thể thành 89,9999999° hoặc 90,0000001°.',
  },
  {
    q: 'Toạ độ tới 10^9. Kiểu nào đủ chứa ux·vx + uy·vy trong C++?',
    options: ['long long (tới khoảng 9,2·10^18)', 'int', 'double, vì số lớn', 'unsigned int'],
    answer: 0,
    explain: 'Hiệu toạ độ tới 2·10^9, mỗi tích tới 4·10^18, tổng tới 8·10^18: vừa long long. double chỉ giữ chính xác tới 2^53 ≈ 9·10^15.',
  },
];

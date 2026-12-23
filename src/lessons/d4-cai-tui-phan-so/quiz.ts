import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Túi chứa 50. Món A (v = 60, w = 10), B (100, 20), C (120, 30). Được cắt món. Giá trị lớn nhất?',
    options: ['240', '220', '180', '160'],
    answer: 0,
    explain: 'Tỉ lệ 6, 5, 4: lấy trọn A, B (w = 30), còn 20 lấy 2/3 món C = 80. Tổng 240.',
  },
  {
    q: 'Vì sao trong cái túi phân số, nhiều nhất chỉ một món bị cắt?',
    options: ['Món bị cắt là món đầu tiên không vừa; sau nó túi đã đầy', 'Vì đề cấm cắt hai món', 'Vì sắp theo khối lượng', 'Không đúng, có thể cắt nhiều món'],
    answer: 0,
    explain: 'Các món trước đều lấy trọn, món không vừa lấp đúng phần còn trống, nên không còn chỗ cho món nào nữa.',
  },
  {
    q: 'Cùng ba món ở câu 1 nhưng KHÔNG được cắt (cái túi 0/1). Tham lam theo tỉ lệ cho 160 (A + B). Đáp án đúng?',
    options: ['220 (B + C)', '160', '180 (A + C)', '240'],
    answer: 0,
    explain: 'Không được cắt thì tham lam theo tỉ lệ sai, phải quy hoạch động (E7).',
  },
  {
    q: 'Trong C++, so sánh a.v / a.w > b.v / b.w với v, w kiểu long long sai ở đâu?',
    options: ['Chia nguyên làm mất phần lẻ: 7/4 và 5/3 đều thành 1', 'Không sai', 'Tràn số', 'Phải dùng >='],
    answer: 0,
    explain: 'Hãy so bằng nhân chéo a.v * b.w > b.v * a.w.',
  },
];

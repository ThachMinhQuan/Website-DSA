import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'n = 8. Mỗi lần sửa một ô tạo bao nhiêu nút mới?',
    options: ['4 (độ sâu + 1)', '15 (cả cây)', '8', '1'],
    answer: 0,
    explain: 'Chỉ các nút trên đường từ gốc tới lá chứa ô đó: log₂ 8 + 1 = 4 nút.',
  },
  {
    q: 'Vì sao có thể dùng chung nút giữa hai phiên bản?',
    options: ['Nút cũ không bao giờ bị sửa sau khi tạo, nên phiên bản cũ luôn nhìn thấy đúng dữ liệu của nó', 'Vì hai phiên bản có cùng gốc', 'Vì cây phân đoạn đối xứng', 'Vì tổng không đổi'],
    answer: 0,
    explain: 'Bền vững nghĩa là chỉ thêm, không sửa: muốn đổi thì tạo bản sao.',
  },
  {
    q: 'Sau q lần sửa trên mảng n phần tử, tổng số nút khoảng bao nhiêu?',
    options: ['2n + q(log₂ n + 1)', 'q · 2n', 'n + q', 'n log n'],
    answer: 0,
    explain: 'Cây ban đầu 2n − 1 nút, mỗi lần sửa thêm một đường đi.',
  },
  {
    q: 'Bài cho phép sửa từ phiên bản bất kỳ (không chỉ bản mới nhất). Điều gì phải thay đổi trong cài đặt?',
    options: ['Không gì cả: chỉ cần bắt đầu từ root[v]', 'Phải chép cả cây phiên bản v', 'Phải dựng lại cây', 'Không làm được'],
    answer: 0,
    explain: 'Mọi phiên bản đều đầy đủ và không bị sửa, nên bắt đầu đi từ gốc nào cũng được.',
  },
];

import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Vì sao mỗi nút chỉ lưu "đoạn con lớn nhất" là không đủ?',
    options: ['Không ghép được: đoạn tốt nhất của cha có thể vắt qua chỗ nối hai con', 'Vì tràn số', 'Vì cây quá sâu', 'Vẫn đủ'],
    answer: 0,
    explain: 'Phần vắt qua cần hậu tố lớn nhất của con trái và tiền tố lớn nhất của con phải; muốn tính tiền tố, hậu tố của cha lại cần tổng.',
  },
  {
    q: 'Tiền tố lớn nhất của nút ghép (A trái, B phải) là gì?',
    options: ['max(A.tiền tố, A.tổng + B.tiền tố)', 'max(A.tiền tố, B.tiền tố)', 'A.tiền tố + B.tiền tố', 'A.tổng + B.tổng'],
    answer: 0,
    explain: 'Tiền tố hoặc dừng trong A, hoặc lấy trọn A rồi đi tiếp một tiền tố của B.',
  },
  {
    q: 'Trong câu hỏi từ dưới lên, vì sao phải giữ L và R riêng thay vì một biến chung?',
    options: ['Phép ghép không giao hoán: thứ tự trái phải quyết định kết quả', 'Để nhanh hơn', 'Vì L, R khác kiểu', 'Không cần, một biến là đủ'],
    answer: 0,
    explain: 'Các nút lấy từ biên phải nằm bên phải mọi nút lấy từ biên trái; ghép sai thứ tự làm sai tiền tố, hậu tố và đoạn vắt qua.',
  },
  {
    q: 'Đoạn rỗng (phần tử trung hoà) có bốn số là gì?',
    options: ['Tổng 0, còn lại −∞', 'Tất cả bằng 0', 'Tất cả −∞', 'Tổng −∞, còn lại 0'],
    answer: 0,
    explain: 'Ghép với đoạn rỗng không được đổi gì. Nếu tiền tố rỗng là 0 thì với dãy toàn số âm sẽ ra 0 thay vì số âm lớn nhất (đề bắt buộc chọn ít nhất một ngày).',
  },
];

import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Không dùng nợ (cập nhật tới từng lá), cộng vào đoạn dài k tốn bao nhiêu?',
    options: ['Ít nhất O(k)', 'O(log n)', 'O(1)', 'O(log k)'],
    answer: 0,
    explain: 'Phải chạm vào cả k lá. Có nợ, mỗi tầng chỉ dừng ở tối đa 2 nút phủ trọn: O(log n).',
  },
  {
    q: 'Nút [1,4] có tổng 10 và nợ +2. Tổng thật của a1 + a2 + a3 + a4 là bao nhiêu?',
    options: ['10', '18', '12', 'Không biết'],
    answer: 0,
    explain: 'Khi ghi nợ, tổng của nút đã được cộng ngay x·độ dài. Nợ chỉ là việc còn phải báo cho các con.',
  },
  {
    q: 'Vì sao câu hỏi cũng phải gọi push trước khi đi xuống?',
    options: ['Các con chưa nhận nợ nên tổng của chúng còn cũ', 'Để tăng tốc', 'Để xoá nút', 'Không cần'],
    answer: 0,
    explain: 'Nếu đi xuống con mà không trả nợ, ta đọc tổng chưa gồm phần cộng đã ghi ở cha.',
  },
  {
    q: 'Đổi bài thành "gán mọi phần tử đoạn bằng x". Nợ cần thay đổi thế nào?',
    options: ['Nợ là giá trị gán (có cờ "đang gán"), nợ mới ghi đè nợ cũ', 'Giữ nguyên phép cộng', 'Không cần nợ', 'Nợ là tổng các x'],
    answer: 0,
    explain: 'Gán sau đè lên gán trước nên không cộng dồn nợ; tổng nút thành x·độ dài. Cần phân biệt "không nợ" với "gán 0".',
  },
];

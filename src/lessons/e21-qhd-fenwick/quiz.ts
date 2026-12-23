import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Vì sao hỏi cây Fenwick ở bước i chỉ thấy các j < i?',
    options: ['Duyệt i từ trái sang, chỉ các phần tử đã xử lý mới được ghi vào cây', 'Fenwick tự loại các j > i', 'Vì hạng của j luôn nhỏ hơn', 'Không đúng, cần lọc thêm'],
    answer: 0,
    explain: 'Điều kiện j < i được bảo đảm bởi thứ tự duyệt; điều kiện a[j] < a[i] được bảo đảm bởi truy vấn trên hạng 1..r−1.',
  },
  {
    q: 'Dãy tăng ngặt, a[i] có hạng r. Hỏi max trên đoạn hạng nào?',
    options: ['1..r−1', '1..r', 'r..m', 'r+1..m'],
    answer: 0,
    explain: 'Giá trị bằng a[i] (cùng hạng r) không được nối vì đòi hỏi tăng ngặt. Không ngặt thì hỏi 1..r.',
  },
  {
    q: 'Vì sao cần nén giá trị trước khi dùng Fenwick?',
    options: ['a_i tới 10⁹, không thể tạo mảng cỡ đó; chỉ cần thứ tự tương đối', 'Để dp nhỏ hơn', 'Fenwick chỉ chạy với số chẵn', 'Để tránh tràn số'],
    answer: 0,
    explain: 'Chỉ so sánh lớn nhỏ giữa các a_i, nên thay a_i bằng hạng 1..m (m ≤ n) không đổi đáp án.',
  },
  {
    q: 'Fenwick lưu max (không phải tổng) có hạn chế gì?',
    options: ['Chỉ cập nhật tăng được, không hỏi được đoạn [l, r] bất kỳ', 'Không hỏi được tiền tố', 'Chậm hơn O(n)', 'Không dùng được với long long'],
    answer: 0,
    explain: 'max không có phép trừ ngược, nên chỉ hỏi tiền tố và chỉ tăng giá trị. Cần đoạn bất kỳ thì dùng cây phân đoạn.',
  },
];

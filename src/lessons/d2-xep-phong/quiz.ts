import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Vì sao số phòng ít nhất không thể nhỏ hơn số cuộc họp chồng nhau nhiều nhất tại một thời điểm?',
    options: ['Các cuộc họp diễn ra cùng lúc phải ở các phòng khác nhau', 'Vì heap có kích thước đó', 'Vì sắp theo giờ bắt đầu', 'Có thể nhỏ hơn'],
    answer: 0,
    explain: 'Đây là cận dưới. Thuật toán tham lam đạt đúng cận dưới này nên tối ưu.',
  },
  {
    q: 'Heap đang chứa giờ rảnh 5, 7, 9. Cuộc họp tiếp theo là [6, 8). Kết quả?',
    options: ['Dùng lại phòng rảnh lúc 5; heap thành 7, 8, 9', 'Mở phòng mới; heap thành 5, 7, 8, 9', 'Dùng lại phòng rảnh lúc 7', 'Bỏ cuộc họp'],
    answer: 0,
    explain: '5 ≤ 6 nên phòng đó trống. Lấy 5 ra, đưa 8 vào.',
  },
  {
    q: 'Cách làm khác: tách mỗi cuộc họp thành sự kiện (+1 tại s, −1 tại e), sắp theo thời điểm rồi cộng dồn, lấy max. Khi một cuộc họp kết thúc đúng lúc cuộc khác bắt đầu, xử lý sự kiện nào trước?',
    options: ['Sự kiện −1 (kết thúc) trước', 'Sự kiện +1 (bắt đầu) trước', 'Thứ tự nào cũng được', 'Gộp thành 0'],
    answer: 0,
    explain: 'Với [s, e), phòng trống ngay lúc e. Xử lý +1 trước sẽ đếm thừa một phòng.',
  },
  {
    q: 'Vì sao thuật toán chỉ cần xem đỉnh heap?',
    options: ['Đỉnh là phòng rảnh sớm nhất; nó còn bận thì mọi phòng khác cũng bận', 'Vì heap chỉ có một phần tử', 'Để tiết kiệm bộ nhớ', 'Vì phòng ở đỉnh luôn trống'],
    answer: 0,
    explain: 'Nếu có phòng trống thì phòng rảnh sớm nhất chắc chắn trống.',
  },
];

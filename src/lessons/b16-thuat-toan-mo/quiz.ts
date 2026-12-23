import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Thuật toán Mo đòi hỏi điều gì ở bài toán?',
    options: [
      'Biết trước mọi truy vấn (offline), và thêm/bớt một phần tử ở mép cửa sổ làm nhanh',
      'Mảng phải sắp xếp',
      'Truy vấn phải xử lý ngay khi đọc (online)',
      'Phải có thao tác gán',
    ],
    answer: 0,
    explain: 'Mo đổi thứ tự truy vấn nên cần đọc hết trước. Mỗi bước dời mép là một lần thêm hoặc bớt phần tử, phải O(1) (hoặc nhanh).',
  },
  {
    q: 'Trong một khối của l (dài B), đầu r di chuyển tổng cộng bao nhiêu?',
    options: ['Tối đa n, vì r được sắp tăng (hoặc giảm) trong khối', 'Tối đa B', 'Tối đa q · n', 'Tối đa √q'],
    answer: 0,
    explain: 'r chạy một chiều trong khối: ≤ n bước. Có n / B khối nên r đi tổng O(n² / B). Còn l mỗi truy vấn dao động ≤ B: tổng O(q · B).',
  },
  {
    q: 'Cửa sổ có cnt = [0, 2, 1, 0] (giá trị 1 xuất hiện 2 lần, giá trị 2 một lần). Bỏ một số 2. Số giá trị khác nhau đổi thế nào?',
    options: ['Từ 2 xuống 1', 'Vẫn là 2', 'Từ 3 xuống 2', 'Từ 2 xuống 0'],
    answer: 0,
    explain: 'cnt[2] về 0 nên giá trị 2 không còn trong cửa sổ; chỉ còn giá trị 1.',
  },
  {
    q: 'Vì sao vòng "mở rộng" đặt trước vòng "thu hẹp"?',
    options: [
      'Để cửa sổ không bao giờ thành đoạn ngược (curL > curR + 1), tránh đếm âm',
      'Để chạy nhanh hơn',
      'Thứ tự không quan trọng trong mọi trường hợp',
      'Vì C++ bắt buộc',
    ],
    answer: 0,
    explain: 'Nếu thu hẹp trước khi hai truy vấn không giao nhau, curL có thể vượt curR, bỏ phần tử không có trong cửa sổ và làm cnt âm. Mở rộng trước giữ cửa sổ luôn hợp lệ.',
  },
];

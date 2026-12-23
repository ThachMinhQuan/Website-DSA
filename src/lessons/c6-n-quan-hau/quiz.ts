import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Hai ô (r1, c1) và (r2, c2) nằm trên cùng một đường chéo khi nào?',
    options: ['r1 + r2 = c1 + c2', 'r1 − c1 = r2 − c2 hoặc r1 + c1 = r2 + c2', 'r1 = r2 hoặc c1 = c2', '|r1 − c1| = |r2 − c2|'],
    answer: 1,
    explain: 'Trên đường chéo chính (xuống phải), hiệu hàng trừ cột không đổi; trên đường chéo phụ (xuống trái), tổng hàng cộng cột không đổi.',
  },
  {
    q: 'Bàn n × n có bao nhiêu đường chéo chính, tức là cần mảng usedD1 cỡ bao nhiêu?',
    options: ['n', 'n + 1', '2n − 1', '2n'],
    answer: 2,
    explain: 'r − c chạy từ −(n − 1) đến n − 1, gồm 2n − 1 giá trị. Cộng thêm n − 1 để chỉ số chạy từ 0 đến 2n − 2.',
  },
  {
    q: 'Nếu quên ba lệnh gán false sau khi gọi tryRow(r + 1) thì điều gì xảy ra?',
    options: [
      'Chương trình vẫn đúng nhưng chậm hơn',
      'Các cột, đường chéo của hậu đã nhấc ra vẫn bị coi là đang dùng, nên bỏ sót nhiều cách',
      'Chương trình lặp vô hạn',
      'Đếm trùng một cách nhiều lần',
    ],
    answer: 1,
    explain: 'Mảng đánh dấu phải phản ánh đúng các hậu đang đặt. Không gỡ thì các nhánh sau bị chặn sai, kết quả đếm nhỏ hơn thật.',
  },
  {
    q: 'Với bàn 8 × 8 trống, cây quay lui có 2056 lần đặt hậu, trong khi số dãy (c0, ..., c7) với mỗi ci từ 0 đến 7 là 8^8 ≈ 16,7 triệu. Vì sao chênh lệch lớn vậy?',
    options: [
      'Vì máy tính bỏ qua các dãy trùng',
      'Vì mỗi khi một tiền tố đã vi phạm, toàn bộ các dãy có tiền tố đó bị cắt bỏ mà không cần xét',
      'Vì chỉ xét các dãy tăng dần',
      'Vì thuật toán dừng ngay khi tìm thấy cách đầu tiên',
    ],
    answer: 1,
    explain: 'Kiểm tra ngay khi đặt mỗi hậu giúp cắt cả một nhánh lớn. Đó là khác biệt giữa quay lui và vét cạn sinh hết rồi mới kiểm tra.',
  },
];

import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Vì sao nên sinh test nhỏ (n ≤ 5–10) khi đối chiếu?',
    options: ['Lỗi thường lộ ra ở trường hợp nhỏ, và test nhỏ dễ dò bằng tay', 'Test lớn làm trâu cho kết quả sai', 'Máy chấm chỉ có test nhỏ', 'Để tiết kiệm bộ nhớ'],
    answer: 0,
    explain: 'Ở bài này phần lớn lần tìm ra lỗi là với n = 1. Với n = 30, dãy toàn âm gần như không bao giờ xuất hiện.',
  },
  {
    q: 'Vì sao bộ sinh cần seed cố định?',
    options: ['Để chạy lại ra đúng bộ test làm sai, sửa xong kiểm tra lại được', 'Để test ngẫu nhiên hơn', 'Vì rand() không có seed thì không chạy', 'Để trâu chạy nhanh hơn'],
    answer: 0,
    explain: 'Có seed là có thể tái hiện. Thường cho seed đổi theo vòng lặp (seed = 1, 2, 3, …) và in seed khi gặp sai.',
  },
  {
    q: 'Chạy 10 000 lượt không thấy khác nhau. Điều đó chứng tỏ gì?',
    options: ['Chỉ tăng độ tin cậy; có thể bộ sinh chưa phủ kiểu dữ liệu gây lỗi', 'Lời giải chắc chắn đúng', 'Trâu sai', 'Phải tăng n lên 10^5'],
    answer: 0,
    explain: 'Ví dụ giá trị luôn không âm thì không bao giờ thấy lỗi ở bài này. Cần nghĩ xem bộ sinh có tạo được số âm, số trùng, n = 1, … hay không.',
  },
  {
    q: 'Trâu phải thoả điều kiện gì?',
    options: ['Đơn giản đến mức gần như chắc chắn đúng, chạy được trên test nhỏ', 'Nhanh bằng lời giải chính', 'Dùng cùng thuật toán với lời giải chính', 'Viết bằng ngôn ngữ khác'],
    answer: 0,
    explain: 'Trâu dùng cùng ý tưởng sẽ mắc cùng lỗi. Hãy viết theo định nghĩa: xét mọi đoạn, mọi tập con, mọi hoán vị.',
  },
];

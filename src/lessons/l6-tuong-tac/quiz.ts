import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Bài tương tác: chương trình in "? 5" bằng cout << "? 5" << "\\n" rồi chờ đọc câu trả lời. Chuyện gì xảy ra?',
    options: ['Câu hỏi còn nằm trong bộ đệm, trình chấm không nhận được, hai bên chờ nhau tới hết giờ', 'Chạy bình thường', 'Trình chấm báo sai định dạng ngay', 'Chương trình đọc được 0'],
    answer: 0,
    explain: "Phải đẩy bộ đệm sau mỗi câu hỏi: endl, cout.flush(), fflush(stdout), hoặc print(..., flush=True). Ở bài thường thì tránh endl, ở bài tương tác thì cần nó.",
  },
  {
    q: 'Vì sao nên viết trình chấm giả lập khi luyện bài tương tác?',
    options: ['Để thử thuật toán trên nhiều dãy ẩn và đếm số câu hỏi mà không cần trình chấm thật', 'Vì đề bắt buộc nộp kèm', 'Để chương trình chạy nhanh hơn', 'Để đọc được dãy ẩn khi nộp'],
    answer: 0,
    explain: 'Trình chấm giả lập trả lời bằng dữ liệu đọc từ tệp. Kết hợp với bộ sinh (L3) để kiểm tra cả tính đúng lẫn giới hạn số câu hỏi.',
  },
  {
    q: 'Bài nộp kết quả (output-only) khác bài thường ở điểm nào?',
    options: ['Chỉ nộp các tệp kết quả cho bộ dữ liệu cho trước; chương trình được chạy bao lâu tuỳ ý trên máy mình', 'Phải nộp chương trình chạy dưới 1 giây', 'Không có dữ liệu vào', 'Chỉ chấm đúng hoặc sai cả bài'],
    answer: 0,
    explain: 'Có thể chạy vét cạn hàng giờ, kết hợp tay và máy, xử lý riêng từng tệp. Điểm thường chấm theo mức độ tốt của từng đáp án.',
  },
  {
    q: 'Với n = 2·10^5, chặt nhị phân trên sườn núi dùng tối đa bao nhiêu câu hỏi?',
    options: ['2·⌈log2 n⌉ = 36', 'n − 1', '⌈log2 n⌉ = 18', '√n ≈ 448'],
    answer: 0,
    explain: 'Mỗi vòng hỏi hai vị trí và đoạn còn khoảng một nửa: 18 vòng. Lưu lại câu trả lời đã có có thể bớt vài câu hỏi trùng.',
  },
];

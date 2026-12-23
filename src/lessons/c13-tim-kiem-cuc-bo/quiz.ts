import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Leo đồi dừng ở trạng thái mà mọi nước đi đều không tốt hơn, nhưng chưa phải lời giải. Trạng thái đó gọi là gì?',
    options: ['Cực tiểu địa phương', 'Cực tiểu toàn cục', 'Điểm dừng của đệ quy', 'Trạng thái vô nghiệm'],
    answer: 0,
    explain: 'Tốt nhất trong vùng lân cận nhưng không phải tốt nhất toàn bộ. Cách thoát: đi ngang, làm lại, hoặc tôi luyện.',
  },
  {
    q: 'Trong tôi luyện mô phỏng, một nước đi làm tăng chi phí Δ = 2 ở nhiệt độ T = 1 được nhận với xác suất bao nhiêu?',
    options: ['e^(−2) ≈ 0,14', '0', '1', 'e^2 ≈ 7,4'],
    answer: 0,
    explain: 'Xác suất e^(−Δ/T). Nhiệt độ cao nhận nước xấu dễ hơn; nguội dần thì gần như chỉ nhận nước tốt.',
  },
  {
    q: 'Vì sao code dùng bộ sinh số ngẫu nhiên tự viết với hạt cố định thay vì rand() theo thời gian?',
    options: ['Để chạy lại cho đúng kết quả, dễ gỡ lỗi; ở đây còn để C++, Python và mô phỏng in cùng một đáp án', 'Vì rand() chậm', 'Vì thuật toán cần số không ngẫu nhiên', 'Không có lý do'],
    answer: 0,
    explain: 'Kết quả tái lập được rất có ích khi gỡ lỗi. Khi thi, có thể đổi hạt nếu nghi bị dữ liệu đối kháng.',
  },
  {
    q: 'Với n = 3, chương trình tìm kiếm cục bộ chạy mãi thì sao?',
    options: ['Không bao giờ dừng: tìm kiếm cục bộ không chứng minh được vô nghiệm, nên phải xử lý n = 2, 3 riêng', 'Dừng và in -1', 'Tìm được lời giải sau nhiều lần làm lại', 'Báo lỗi tràn số'],
    answer: 0,
    explain: 'Tìm kiếm cục bộ chỉ tìm, không chứng minh. Biết trước n = 2, 3 vô nghiệm (vét cạn) nên in -1 ngay.',
  },
];

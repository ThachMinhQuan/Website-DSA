import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Điều kiện cốt lõi để dùng được Aliens là gì?',
    options: ['f(k) lõm (hoặc lồi) theo k: độ chênh f(k+1) − f(k) đơn điệu', 'Mảng a đã sắp xếp', 'K nhỏ', 'Mọi a[i] khác nhau'],
    answer: 0,
    explain: 'Chỉ khi f lõm thì mỗi k mới là điểm tiếp xúc của một đường thẳng độ dốc λ nào đó; khi đó có λ làm bài không ràng buộc chọn đúng k.',
  },
  {
    q: 'Phí λ tăng thì số quầy c(λ) thay đổi thế nào?',
    options: ['Giảm (hoặc giữ nguyên)', 'Tăng', 'Không đổi', 'Thay đổi tuỳ ý'],
    answer: 0,
    explain: 'Mỗi quầy đắt hơn nên mở ít hơn. Tính đơn điệu này cho phép chặt nhị phân λ.',
  },
  {
    q: 'Vì sao phải phá hoà (cùng giá trị thì lấy ít quầy) một cách nhất quán?',
    options: ['Ở λ đúng, nhiều số quầy cùng tối ưu (đoạn phẳng); phá hoà nhất quán để c(λ) đơn điệu và điều kiện chặt đúng', 'Để chạy nhanh hơn', 'Vì C++ yêu cầu', 'Không cần phá hoà'],
    answer: 0,
    explain: 'Khi đường thẳng trùng một cạnh của đường cong, mọi k trên cạnh đó đều tối ưu. Luôn lấy k nhỏ nhất rồi cộng λ·K (không phải λ·c) cho kết quả đúng.',
  },
  {
    q: 'Đáp án cuối là g(λ) + λ·K, không phải g(λ) + λ·c(λ). Vì sao?',
    options: ['K nằm trên đoạn phẳng chạm đường thẳng, nên f(K) = g + λK dù c(λ) có thể khác K', 'Hai công thức luôn bằng nhau', 'Vì c(λ) luôn bằng K', 'Để tránh tràn số'],
    answer: 0,
    explain: 'g(λ) + λ·c(λ) = f(c(λ)), mà c(λ) có thể nhỏ hơn K. Trên đoạn phẳng, f(K) = g + λK.',
  },
];

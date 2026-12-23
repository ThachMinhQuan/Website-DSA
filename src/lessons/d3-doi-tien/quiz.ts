import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Mệnh giá 1, 3, 4. Đổi 6 đồng: tham lam dùng mấy đồng, tối ưu mấy đồng?',
    options: ['Tham lam 3 (4+1+1), tối ưu 2 (3+3)', 'Cả hai đều 2', 'Tham lam 2, tối ưu 3', 'Cả hai đều 3'],
    answer: 0,
    explain: 'Lấy đồng 4 trước buộc phải bù hai đồng 1. Đây là phản ví dụ kinh điển.',
  },
  {
    q: 'Mệnh giá 3 và 5. Tham lam đổi 9 thế nào?',
    options: ['Lấy 5, còn 4, lấy 3, còn 1: bế tắc dù 9 = 3+3+3', 'Lấy 3 đồng 3', 'Lấy 5 + 3 + 1', 'Không có cách đổi 9'],
    answer: 0,
    explain: 'Tham lam có thể không tìm ra cách đổi nào trong khi cách đổi vẫn tồn tại.',
  },
  {
    q: 'Công thức đúng của dp[v] (số đồng ít nhất để đổi đúng v)?',
    options: ['dp[v] = min(dp[v − c] + 1) với mọi c ≤ v', 'dp[v] = dp[v − c_max] + 1', 'dp[v] = v / c_max', 'dp[v] = dp[v − 1] + 1'],
    answer: 0,
    explain: 'Thử mọi đồng cuối cùng c; phần còn lại v − c đã được tính tối ưu.',
  },
  {
    q: 'Muốn biết một hệ tiền có "an toàn" với tham lam không, cách chắc chắn nhất trong giờ thi là gì?',
    options: ['Chạy cả tham lam và quy hoạch động cho mọi v đến một giới hạn, so sánh', 'Kiểm tra các mệnh giá có tăng dần không', 'Kiểm tra có đồng 1 không', 'Thử một giá trị v bất kỳ'],
    answer: 0,
    explain: 'Có đồng 1 chỉ bảo đảm đổi được, không bảo đảm ít đồng nhất. So sánh trên nhiều v là cách tìm phản ví dụ nhanh và đáng tin.',
  },
];

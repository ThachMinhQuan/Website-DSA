import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Ở bước gộp của đoạn [l, r), vì sao không cần kiểm tra điều kiện i < j cho cặp (i ở nửa trái, j ở nửa phải)?',
    options: ['Chia theo chỉ số nên mọi phần tử nửa trái đứng trước mọi phần tử nửa phải', 'Vì đã sắp theo a', 'Vì cây Fenwick tự kiểm tra', 'Vì i luôn bằng j − 1'],
    answer: 0,
    explain: 'Đây là ý chính của CDQ: một chiều (thời gian, chỉ số) được "tiêu" bởi phép chia đôi, chiều thứ hai bởi sắp xếp, chiều thứ ba bởi Fenwick.',
  },
  {
    q: 'Độ phức tạp O(n log² n) đến từ đâu?',
    options: ['log n tầng chia, mỗi tầng O(n) thao tác Fenwick, mỗi thao tác O(log n)', 'Sắp xếp n lần', 'Fenwick có log² n tầng', 'Mỗi điểm được hỏi log² n lần'],
    answer: 0,
    explain: 'Mỗi điểm được đưa vào và hỏi một lần ở mỗi tầng: tổng O(n log n) thao tác, mỗi thao tác log n.',
  },
  {
    q: 'Hai điểm có cùng a, một ở nửa trái, một ở nửa phải. Điều gì bảo đảm điểm trái được đếm cho điểm phải?',
    options: ['Vòng while dùng a[ord[i]] ≤ a[ord[j]], nên điểm trái có a bằng được đưa vào trước khi điểm phải hỏi', 'Phép trộn đặt điểm phải trước', 'Không bảo đảm, phải xử lý riêng', 'Vì b được nén'],
    answer: 0,
    explain: 'Nếu dùng < thay cho ≤ thì các điểm có a bằng nhau bị bỏ sót.',
  },
  {
    q: 'Vì sao sau bước gộp phải rút các điểm nửa trái khỏi cây Fenwick?',
    options: ['Cây dùng chung cho mọi đoạn; để lại thì các đoạn sau đếm cả điểm không liên quan', 'Để tiết kiệm bộ nhớ', 'Vì Fenwick không cho thêm hai lần', 'Không cần, chỉ để code đẹp'],
    answer: 0,
    explain: 'Rút đúng các điểm đã thêm tốn O(k log n); khởi tạo lại cả cây O(n) ở mỗi nút sẽ thành O(n²).',
  },
];

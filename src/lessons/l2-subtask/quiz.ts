import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Còn 40 phút, em chỉ nghĩ ra cách O(n²) và cách mảng đếm. Nên làm gì?',
    options: ['Viết cả hai, chọn theo dữ liệu: chắc được 60 điểm', 'Bỏ bài, chuyển bài khác', 'Nộp O(n²) cho mọi test, hy vọng máy nhanh', 'Cố nghĩ lời giải đầy đủ tới phút cuối'],
    answer: 0,
    explain: 'Điểm từng phần cộng dồn. Hai cách đơn giản, mỗi cách ăn trọn một subtask, đã được 60/100 mà ít rủi ro.',
  },
  {
    q: 'Vì sao nên giữ cách vét cạn kể cả khi đã có lời giải đầy đủ?',
    options: ['Để đối chiếu kết quả trên test nhỏ, và làm lưới an toàn cho subtask 1', 'Vì vét cạn luôn nhanh hơn', 'Vì đề bắt buộc', 'Không nên giữ, sẽ bị trừ điểm'],
    answer: 0,
    explain: 'Nếu lời giải đầy đủ có lỗi ở trường hợp biên, nhánh vét cạn vẫn giữ điểm subtask nhỏ. Nó cũng là "trâu" để sinh test so sánh (L3).',
  },
  {
    q: 'Cách 2 (mảng đếm) sai ở dữ liệu nào nếu gọi nhầm?',
    options: ['Có a_i âm hoặc lớn hơn 10^6: chỉ số mảng ra ngoài phạm vi', 'n lớn', 'S = 0', 'Các a_i bằng nhau'],
    answer: 0,
    explain: 'cnt[x] với x âm là truy cập ngoài mảng: có thể chạy sai, có thể bị lỗi chạy (RTE). Phải kiểm tra điều kiện trước khi gọi.',
  },
  {
    q: 'Thứ tự kiểm tra trong chương trình nộp là n ≤ 2000, rồi giá trị nhỏ, rồi cách 3. Nếu đổi thành luôn ưu tiên cách 3 thì sao?',
    options: ['Vẫn đúng nếu cách 3 không có lỗi, nhưng mất lưới an toàn khi cách 3 sai ở trường hợp biên', 'Chương trình chạy chậm hơn', 'Sai mọi test', 'Không biên dịch được'],
    answer: 0,
    explain: 'Cách đơn giản nhất kịp giờ là cách ít rủi ro nhất. Dùng nó ở nơi nó đủ nhanh, dành cách phức tạp cho phần còn lại.',
  },
];

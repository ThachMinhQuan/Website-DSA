import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Một bài toán thuộc lớp NP nghĩa là gì?',
    options: ['Nếu được đưa một lời giải, ta kiểm tra nó đúng hay sai trong thời gian đa thức', 'Không có thuật toán nào giải được', 'Chỉ giải được bằng máy tính lượng tử', 'Luôn cần thời gian 2^n'],
    answer: 0,
    explain: 'NP là lớp bài "dễ kiểm tra". Mọi bài trong P đều thuộc NP. Câu hỏi P = NP (dễ kiểm tra có kéo theo dễ giải không) vẫn chưa ai trả lời.',
  },
  {
    q: 'Bài chia hai nhóm này NP-khó, nhưng đề cho a_i ≤ 1000, n ≤ 1000. Cách nào phù hợp?',
    options: ['QHĐ tổng tập con theo giá trị: O(n · tổng) ≈ 10^9 bit, dùng bitset', 'Vét cạn 2^n', 'Tham lam là đủ', 'Không giải được'],
    answer: 0,
    explain: 'NP-khó nói về đa thức theo độ dài dữ liệu (số chữ số). Khi giá trị nhỏ, QHĐ theo giá trị (giả đa thức) chạy tốt (E9).',
  },
  {
    q: 'Gặp bài NP-khó trong đề thi với n ≤ 40. Hướng nào hợp lý?',
    options: ['Gặp nhau ở giữa: chia đôi, mỗi nửa 2^20 tổng, sắp xếp rồi ghép', 'Vét cạn 2^40', 'Tham lam vì n lớn', 'Đổi sang thuật toán đa thức'],
    answer: 0,
    explain: '2^40 ≈ 10^12 quá chậm, nhưng 2·2^20 ≈ 2·10^6 tổng thì nhanh. Ghép hai nửa bằng sắp xếp và chặt nhị phân hoặc hai con trỏ.',
  },
  {
    q: 'Vì sao tham lam ở bài này cho 2 với dữ liệu 3 3 2 2 2?',
    options: ['Hai món 3 bị chia đôi, ba món 2 không chia đều được; tối ưu là 3 + 3 với 2 + 2 + 2', 'Vì sắp xếp sai', 'Vì có món bằng nhau', 'Tham lam luôn sai ở bài này'],
    answer: 0,
    explain: 'Tham lam chỉ nhìn trạng thái hiện tại. Đây là phản ví dụ nhỏ nhất kiểu "nhóm hai số lớn đấu với nhóm ba số nhỏ".',
  },
];

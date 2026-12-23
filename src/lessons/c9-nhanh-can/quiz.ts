import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Một cận dưới dùng được trong nhánh cận phải thỏa điều kiện gì?',
    options: ['Không lớn hơn chi phí của mọi lời giải hoàn chỉnh trong cây con', 'Bằng đúng chi phí tối ưu của cây con', 'Lớn hơn chi phí của mọi lời giải trong cây con', 'Tính được trong O(1)'],
    answer: 0,
    explain: 'Nếu cận lớn hơn chi phí thật của một lời giải nào đó, ta có thể cắt mất lời giải tối ưu.',
  },
  {
    q: 'Đường 1 → 3 đã tốn 9. minOut của thành phố 3 là 2, tổng minOut các thành phố chưa thăm là 7, kết quả tốt nhất hiện có là 17. Code làm gì?',
    options: ['Cắt, vì 9 + 2 + 7 = 18 ≥ 17', 'Đi tiếp, vì 9 < 17', 'Đi tiếp, vì 9 + 7 = 16 < 17', 'Cập nhật kết quả thành 18'],
    answer: 0,
    explain: 'Cận dưới gồm cả cạnh rời thành phố đang đứng: 9 + 2 + 7 = 18.',
  },
  {
    q: 'Vì sao dùng điều kiện ≥ best chứ không chỉ > best khi cắt?',
    options: ['Đề chỉ hỏi chi phí nhỏ nhất, cây con không thể cho kết quả nhỏ hơn hẳn thì không cần xét', 'Để tránh tràn số', 'Vì > sẽ cho kết quả sai', 'Không có lý do'],
    answer: 0,
    explain: 'Dùng > vẫn đúng, chỉ cắt ít hơn. Nếu đề yêu cầu liệt kê mọi hành trình tối ưu thì phải dùng >.',
  },
  {
    q: 'Với bài cái túi 0/1 bằng nhánh cận (tìm giá trị lớn nhất), cận nào vừa hợp lệ vừa chặt nhất trong các phương án dưới đây?',
    options: [
      'Giá trị đã chọn + giá trị lấy tham lam theo tỉ lệ giá/khối lượng cho phần sức chứa còn lại (cho phép lấy một phần vật)',
      'Giá trị đã chọn',
      'Giá trị đã chọn + giá trị vật kế tiếp',
      'Tổng giá trị mọi vật',
    ],
    answer: 0,
    explain: 'Bài tìm max cần cận trên. Cái túi phân số luôn không kém cái túi 0/1, nên là cận trên hợp lệ và khá chặt. "Tổng mọi vật" cũng hợp lệ nhưng quá lỏng.',
  },
];

import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'multiset ms = {3, 5, 5, 5}. Sau ms.erase(5), ms còn gì?',
    options: ['{3}', '{3, 5, 5}', '{3, 5}', '{5, 5, 5}'],
    answer: 0,
    explain: 'erase(giá trị) xoá mọi bản sao. Muốn xoá một bản: ms.erase(ms.find(5)), sau khi kiểm tra find khác end().',
  },
  {
    q: 'map<int,int> m rỗng. Sau lệnh if (m[7] > 0) {...}, m.size() bằng bao nhiêu?',
    options: ['1', '0', 'Lỗi biên dịch', 'Không xác định'],
    answer: 0,
    explain: 'Toán tử [] tạo khoá 7 với giá trị 0 nếu chưa có. Chỉ hỏi thì dùng find hoặc count.',
  },
  {
    q: 's là set<int>. Lời gọi nào chạy O(log n)?',
    options: ['s.lower_bound(x)', 'lower_bound(s.begin(), s.end(), x)', 'Cả hai', 'Không cái nào'],
    answer: 0,
    explain: 'Hàm lower_bound chung chỉ nhảy iterator từng bước trên set (không truy cập ngẫu nhiên được), thành O(n). Hàm thành viên đi theo cây: O(log n).',
  },
  {
    q: 'Cần đếm tần suất từ, không cần thứ tự, muốn nhanh nhất trung bình. Chọn gì?',
    options: ['unordered_map', 'map', 'multiset', 'set'],
    answer: 0,
    explain: 'unordered_map là bảng băm: O(1) trung bình, nhưng không có lower_bound và không duyệt theo thứ tự.',
  },
];

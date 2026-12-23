import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Treap thoả hai tính chất nào cùng lúc?',
    options: ['Cây tìm kiếm theo khoá và đống theo độ ưu tiên', 'Cây cân bằng AVL và đống', 'Cây đầy đủ và đống', 'Cây tìm kiếm theo độ ưu tiên và đống theo khoá'],
    answer: 0,
    explain: 'Khoá quyết định trái/phải, độ ưu tiên quyết định trên/dưới. Với các cặp khoá, ưu tiên khác nhau thì hình dạng cây là duy nhất.',
  },
  {
    q: 'Thêm 1, 2, 3, …, n theo thứ tự tăng dần. Cây tìm kiếm thường cao n; Treap cao khoảng bao nhiêu?',
    options: ['O(log n) kỳ vọng', 'n', '√n', 'luôn đúng ⌈log₂ n⌉'],
    answer: 0,
    explain: 'Hình dạng chỉ phụ thuộc vào ưu tiên ngẫu nhiên, không phụ thuộc thứ tự thêm, nên giống cây tìm kiếm dựng từ thứ tự ngẫu nhiên.',
  },
  {
    q: 'split(t, x) trả về a, b. Điều nào luôn đúng?',
    options: ['Mọi khoá của a < x ≤ mọi khoá của b', 'a và b có cỡ bằng nhau', 'a chứa gốc cũ', 'b rỗng khi x lớn hơn gốc'],
    answer: 0,
    explain: 'Tách theo khoá: mọi khoá < x sang a, còn lại sang b. Cỡ hai phần tuỳ dữ liệu.',
  },
  {
    q: 'Khi ghép a và b (mọi khoá a < mọi khoá b), vì sao chỉ so ưu tiên của hai gốc?',
    options: ['Gốc là nút ưu tiên lớn nhất của mỗi cây, nên gốc chung phải là một trong hai gốc', 'Vì hai gốc có khoá gần nhau nhất', 'Để cây cân bằng hoàn hảo', 'Không cần so gì cả'],
    answer: 0,
    explain: 'Theo tính chất đống, gốc cây ghép là nút có ưu tiên lớn nhất trong cả hai cây.',
  },
];

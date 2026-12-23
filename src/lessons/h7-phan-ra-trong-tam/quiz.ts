import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Vì sao luôn gỡ trọng tâm chứ không gỡ đỉnh bất kỳ?',
    options: ['Mỗi mảnh còn ≤ một nửa nên chỉ có O(log n) tầng; gỡ đỉnh bất kỳ có thể tạo n tầng (cây đường thẳng, gỡ đầu mút)', 'Vì trọng tâm có bậc lớn nhất', 'Để đếm đúng, đỉnh khác cho sai kết quả', 'Vì trọng tâm là gốc 1'],
    answer: 0,
    explain: 'Kết quả vẫn đúng với đỉnh bất kỳ, nhưng thời gian là tổng cỡ các thành phần qua mọi tầng: O(n log n) với trọng tâm, O(n²) nếu xấu.',
  },
  {
    q: 'Tại sao phải đếm một mảnh xong rồi mới thêm nó vào cnt?',
    options: ['Để không ghép hai đỉnh cùng một mảnh: đường giữa chúng không qua trọng tâm', 'Để tiết kiệm bộ nhớ', 'Vì cnt phải sắp xếp', 'Không cần, thứ tự nào cũng được'],
    answer: 0,
    explain: 'Hai đỉnh cùng mảnh có độ sâu cộng lại bằng K chưa chắc cách nhau K; cặp đó sẽ được đếm đúng ở tầng sau.',
  },
  {
    q: 'Mỗi đỉnh thuộc bao nhiêu thành phần trong suốt quá trình?',
    options: ['O(log n): mỗi tầng cỡ thành phần chứa nó giảm ít nhất một nửa', 'Đúng 1', 'O(n)', 'O(√n)'],
    answer: 0,
    explain: 'Cây trọng tâm có độ sâu ≤ log₂ n + 1.',
  },
  {
    q: 'Với yêu cầu "đếm cặp có khoảng cách ≤ K", phần nào thay đổi?',
    options: ['Đếm cặp qua trọng tâm bằng sắp xếp độ sâu + hai con trỏ (trừ đi cặp cùng mảnh)', 'Không đổi gì', 'Phải bỏ trọng tâm', 'Dùng Floyd'],
    answer: 0,
    explain: 'Đếm cặp (x, y) với d(x) + d(y) ≤ K trong cả thành phần bằng hai con trỏ, rồi trừ các cặp nằm cùng một mảnh: O(n log² n).',
  },
];

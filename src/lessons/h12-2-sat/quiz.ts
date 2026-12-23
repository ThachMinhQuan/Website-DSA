import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Mệnh đề (x ∨ ¬y) cho những cạnh kéo theo nào?',
    options: ['¬x → ¬y và y → x', 'x → ¬y và ¬y → x', '¬x → y và y → ¬x', 'x → y và y → x'],
    answer: 0,
    explain: 'a ∨ b cho ¬a → b và ¬b → a. Ở đây a = x, b = ¬y: ¬x → ¬y và y → x.',
  },
  {
    q: 'Khi nào bài toán vô nghiệm?',
    options: ['Có biến x mà x và ¬x cùng một thành phần liên thông mạnh', 'Có đường từ x tới ¬x', 'Đồ thị kéo theo có chu trình', 'Có mệnh đề (x ∨ x)'],
    answer: 0,
    explain: 'Chỉ có đường x → ¬x thì vẫn được (chọn x sai). Phải có cả hai chiều x → ¬x và ¬x → x mới bế tắc.',
  },
  {
    q: 'Tarjan đánh số thành phần theo thứ tự nào, và chọn x đúng khi nào?',
    options: ['Tô pô ngược (thành phần "cuối" xong trước); chọn x đúng khi comp[x] < comp[¬x]', 'Tô pô xuôi; chọn x đúng khi comp[x] < comp[¬x]', 'Ngẫu nhiên; chọn tuỳ ý', 'Theo số hiệu đỉnh; chọn x đúng khi x < ¬x'],
    answer: 0,
    explain: 'Thành phần nào không đi ra đâu được thì xong trước, nhận số nhỏ. Chọn literal nằm sau (số nhỏ hơn) thì không thể kéo theo phủ định của chính nó.',
  },
  {
    q: 'Yêu cầu "đội 3 bắt buộc họp sáng" viết thành mệnh đề 2-SAT thế nào?',
    options: ['(3 ∨ 3), tức cạnh ¬3 → 3', '(3 ∨ ¬3)', '(¬3 ∨ ¬3)', 'Không viết được'],
    answer: 0,
    explain: 'x ∨ x tương đương x. Cạnh ¬x → x khiến chọn ¬x là mâu thuẫn, nên thuật toán sẽ chọn x.',
  },
];

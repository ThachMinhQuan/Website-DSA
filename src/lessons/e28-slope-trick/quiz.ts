import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Slope trick lưu hàm lồi f bằng gì?',
    options: ['Giá trị nhỏ nhất và tập điểm gãy (mỗi điểm làm độ dốc đổi 1)', 'Giá trị f tại mọi x nguyên', 'Hệ số của một đa thức', 'Một cây phân đoạn trên trục x'],
    answer: 0,
    explain: 'Hàm lồi tuyến tính từng khúc với độ dốc nguyên được xác định hoàn toàn bởi đáy và các điểm gãy. Điểm gãy bên trái đáy vào heap max, bên phải vào heap min.',
  },
  {
    q: 'Phép f(x) ← min f(y) với |y − x| ≤ d làm gì với hai heap?',
    options: ['Mọi điểm gãy trái lùi d, mọi điểm gãy phải tiến d; đáy không đổi', 'Xoá mọi điểm gãy cách đáy quá d', 'Cộng d vào giá trị nhỏ nhất', 'Không làm gì'],
    answer: 0,
    explain: 'Nhánh đi xuống dời sang trái, nhánh đi lên dời sang phải, đáy phẳng rộng thêm 2d. Nhờ cộng lười addL, addR nên mất O(1).',
  },
  {
    q: 'Cộng |x − a| khi a nằm bên trái đáy [l, r]. Giá trị nhỏ nhất tăng bao nhiêu?',
    options: ['l − a', 'r − a', '0', '(l + r)/2 − a'],
    answer: 0,
    explain: 'Hàm mới đạt min tại l (độ dốc trái của l là −1 từ f cộng +1 từ |x − a| nên bằng 0 trên [đỉnh trái kế tiếp hoặc a, l]). Giá trị tại l là f(l) + (l − a).',
  },
  {
    q: 'Vì sao khi cộng |x − a| ta đẩy a hai lần vào cùng một heap (trường hợp a ngoài đáy)?',
    options: ['Độ dốc của |x − a| đổi 2 tại a (từ −1 sang +1)', 'Để heap luôn có số phần tử chẵn', 'Để phòng a bị xoá nhầm', 'Vì a được dùng ở hai phút liên tiếp'],
    answer: 0,
    explain: 'Mỗi điểm gãy trong heap ứng với độ dốc đổi 1. |x − a| làm độ dốc tăng 2 tại a; một bản sao bù cho đỉnh vừa chuyển sang heap kia, một bản là phần thêm.',
  },
];

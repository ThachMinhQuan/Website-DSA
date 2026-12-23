import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Mảng một chiều dài 6, ban đầu toàn 0. Cộng 3 vào đoạn [2, 4] bằng mảng hiệu D (đánh số từ 1). Những ô nào của D thay đổi?',
    options: ['D[2] += 3 và D[5] −= 3', 'D[2] += 3 và D[4] −= 3', 'D[1] += 3 và D[4] −= 3', 'D[2], D[3], D[4] cùng += 3'],
    answer: 0,
    explain: 'Dấu +3 ở đầu đoạn, dấu −3 ngay sau cuối đoạn (r + 1). Cộng dồn D: các ô 2..4 nhận 3, từ ô 5 trở đi +3 − 3 = 0.',
  },
  {
    q: 'Vì sao mảng hiệu hai chiều cần thêm dấu +v ở D[r2+1][c2+1]?',
    options: [
      'Hai dấu −v ở hàng r2+1 và cột c2+1 cùng ảnh hưởng vùng góc dưới phải, trừ hai lần',
      'Để mảng D có tổng bằng 0',
      'Vì hình chữ nhật có bốn góc',
      'Để tránh tràn số',
    ],
    answer: 0,
    explain: 'Vùng i > r2, j > c2 nhận +v từ góc đầu và −v hai lần: tổng −v. Thêm +v ở góc chéo để vùng này về 0.',
  },
  {
    q: '10^5 lần cộng vào hình chữ nhật trên lưới 1000 × 1000, chỉ hỏi lưới cuối cùng. Cách nào hợp lý?',
    options: ['Mảng hiệu: O(k + nm) ≈ 1,1·10^6', 'Cộng thẳng từng ô: O(k·nm)', 'Mảng cộng dồn B9 dựng lại sau mỗi lần cập nhật', 'Cây phân đoạn hai chiều'],
    answer: 0,
    explain: 'Cộng thẳng tới 10^5 · 10^6 = 10^11. Mảng hiệu ghi 4 dấu mỗi lần, cộng dồn một lần ở cuối.',
  },
  {
    q: 'Mảng hiệu không còn phù hợp khi nào?',
    options: ['Khi cần đọc giá trị một ô xen giữa các lần cập nhật', 'Khi v âm', 'Khi hình chữ nhật chạm mép lưới', 'Khi lưới chỉ có một hàng'],
    answer: 0,
    explain: 'Muốn biết giá trị thật phải cộng dồn, tốn O(nm) mỗi lần hỏi. Khi cập nhật và hỏi xen kẽ, dùng cây Fenwick trên mảng hiệu (F13).',
  },
];

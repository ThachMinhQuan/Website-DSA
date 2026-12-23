import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Xâu "[(])". Chương trình in gì?',
    options: ['3', '4', '5', 'DUNG'],
    answer: 0,
    explain: 'Tới "]" ở vị trí 3, đỉnh là "(": không khớp.',
  },
  {
    q: 'Vì sao ngoặc đóng phải khớp với ĐỈNH, không phải ngoặc mở bất kỳ?',
    options: ['Ngoặc đóng luôn đóng ngoặc mở gần nhất chưa đóng (vào sau ra trước)', 'Vì đỉnh dễ lấy nhất', 'Để chạy nhanh hơn', 'Không cần, khớp bất kỳ là được'],
    answer: 0,
    explain: 'Trong dãy đúng, các cặp lồng nhau chứ không cắt nhau: cặp mở sau phải đóng trước.',
  },
  {
    q: 'Tính biểu thức hậu tố "3 4 + 2 *" bằng ngăn xếp được?',
    options: ['14', '11', '10', '24'],
    answer: 0,
    explain: 'Đẩy 3, 4; gặp + lấy 4, 3 ra đẩy 7; đẩy 2; gặp * lấy 2, 7 ra đẩy 14.',
  },
  {
    q: 'Chỉ có một loại ngoặc "()". Có thể bỏ ngăn xếp không?',
    options: ['Được: chỉ cần một biến đếm số ngoặc mở đang chờ', 'Không, vẫn cần ngăn xếp', 'Chỉ khi n chẵn', 'Chỉ khi xâu đúng'],
    answer: 0,
    explain: 'Mọi phần tử trong ngăn xếp giống nhau nên chỉ cần biết cỡ. Biến đếm không được âm, cuối cùng phải bằng 0.',
  },
];

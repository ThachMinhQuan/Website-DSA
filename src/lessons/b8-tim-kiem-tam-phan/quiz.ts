import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Tìm kiếm tam phân trên khoảng dài 10^9 cần khoảng bao nhiêu vòng?',
    options: ['Khoảng 51 vòng (mỗi vòng còn 2/3)', 'Khoảng 30 vòng', 'Khoảng 19 vòng (log₃ 10^9)', 'Khoảng 10^3 vòng'],
    answer: 0,
    explain: 'Mỗi vòng chỉ bỏ một phần ba nên khoảng còn 2/3: log_{3/2}(10^9) ≈ 51 vòng, mỗi vòng tính f hai lần.',
  },
  {
    q: 'Hàm nào dùng được tìm kiếm tam phân để tìm giá trị nhỏ nhất?',
    options: ['f(x) = (x − 5)² + 3', 'f(x) = sin x trên [0, 100]', 'f(x) = x mod 7', 'f(x) = |x − 2| · |x − 9|'],
    answer: 0,
    explain: 'Parabol là hàm lồi, giảm rồi tăng. sin x có nhiều đáy; x mod 7 nhảy; |x − 2|·|x − 9| có hai đáy tại 2 và 9 với một đỉnh ở giữa.',
  },
  {
    q: 'f(m1) = f(m2) với f lồi. Kết luận nào đúng?',
    options: ['Giá trị nhỏ nhất đạt được trong đoạn [m1, m2]', 'Giá trị nhỏ nhất nằm ngoài [m1, m2]', 'f là hàm hằng', 'Không kết luận được gì'],
    answer: 0,
    explain: 'Nếu điểm nhỏ nhất x* nằm bên trái m1 thì m1 nằm giữa x* và m2, và vì lồi f(m1) < f(m2) (hoặc bằng khi f phẳng, khi đó m1 cũng là điểm nhỏ nhất).',
  },
  {
    q: 'Bài TAMPHAN thật ra có lời giải không cần tam phân. Đó là gì?',
    options: ['Đặt trạm ở trung vị có trọng số của các điểm', 'Đặt trạm ở trung bình cộng các vị trí', 'Đặt trạm ở điểm có trọng số lớn nhất', 'Đặt trạm ở giữa min và max'],
    answer: 0,
    explain: 'Sắp các điểm, đi từ trái cộng dồn trọng số; điểm đầu tiên mà tổng ≥ nửa tổng trọng số là vị trí tốt nhất. Tam phân vẫn đáng học vì dùng được cho mọi hàm lồi.',
  },
];

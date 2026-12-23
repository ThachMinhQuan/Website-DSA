import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Các hoạt động [0, 5), [4, 7), [6, 11). Chọn "ngắn nhất trước" được mấy hoạt động, tối ưu là mấy?',
    options: ['Ngắn nhất trước được 1, tối ưu là 2', 'Cả hai đều 2', 'Ngắn nhất trước được 2, tối ưu là 3', 'Cả hai đều 1'],
    answer: 0,
    explain: '[4, 7) ngắn nhất, được chọn trước và chồng lên cả hai hoạt động còn lại. Tối ưu: [0, 5) và [6, 11).',
  },
  {
    q: 'Hoạt động vừa chọn là [2, 6). Hoạt động kế tiếp (theo thứ tự đã sắp) là [6, 9). Code làm gì?',
    options: ['Chọn, vì 6 ≥ 6: hoạt động trước kết thúc đúng lúc hoạt động sau bắt đầu', 'Bỏ, vì chạm nhau tại 6', 'Chọn và bỏ [2, 6)', 'Tùy thứ tự nhập'],
    answer: 0,
    explain: 'Hoạt động chiếm [s, e): kết thúc lúc 6 thì lúc 6 đã rảnh. Đề dùng đoạn đóng [s, e] thì phải đổi thành s > lastEnd.',
  },
  {
    q: 'Vì sao chỉ cần so với hoạt động vừa chọn, không cần so với mọi hoạt động đã chọn?',
    options: ['Các hoạt động được xét theo giờ kết thúc tăng, nên hoạt động vừa chọn kết thúc muộn nhất trong số đã chọn', 'Vì các hoạt động đã chọn không chồng nhau', 'Vì đã sắp theo giờ bắt đầu', 'Không đúng, phải so với tất cả'],
    answer: 0,
    explain: 'Nếu s ≥ lastEnd thì s ≥ giờ kết thúc của mọi hoạt động đã chọn.',
  },
  {
    q: 'Lập luận "đổi chỗ" chứng minh tham lam đúng như thế nào?',
    options: [
      'Lấy một lời giải tối ưu bất kỳ, thay hoạt động đầu tiên của nó bằng hoạt động kết thúc sớm nhất: vẫn hợp lệ, cùng số lượng',
      'Thử mọi tập con và so sánh',
      'Quy nạp theo số hoạt động bị bỏ',
      'Chứng minh mọi lời giải tối ưu đều bằng nhau',
    ],
    answer: 0,
    explain: 'Hoạt động kết thúc sớm nhất kết thúc không muộn hơn hoạt động đầu của lời giải tối ưu, nên thay vào không chồng lên các hoạt động sau.',
  },
];

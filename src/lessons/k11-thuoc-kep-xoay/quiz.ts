import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Vì sao chỉ cần xét các đỉnh của bao lồi?',
    options: ['Hàm khoảng cách tới một điểm cố định là lồi, đạt max tại đỉnh của đa giác lồi', 'Vì các điểm trong bao gần nhau', 'Vì bao lồi có ít đỉnh', 'Chỉ đúng khi điểm phân bố đều'],
    answer: 0,
    explain: 'Với mỗi điểm a, điểm xa a nhất trong tập là một đỉnh bao. Áp dụng hai lần: cặp xa nhất là hai đỉnh bao.',
  },
  {
    q: 'Vì sao con trỏ j chỉ tiến, không bao giờ lùi?',
    options: ['Khi cạnh xoay ngược chiều kim đồng hồ, điểm xa cạnh nhất cũng xoay cùng chiều', 'Vì j bắt đầu từ 1', 'Vì bao lồi đã sắp theo x', 'Vì diện tích luôn tăng'],
    answer: 0,
    explain: 'Hướng pháp tuyến của cạnh quay đơn điệu quanh bao, nên điểm chạm của đường song song cũng quay đơn điệu. Cả vòng, j đi tối đa khoảng 2 vòng: O(h).',
  },
  {
    q: 'Nếu bao giữ lại điểm thẳng hàng trên cạnh, điều kiện "diện tích tăng thì đẩy" có thể làm gì?',
    options: ['Dừng sớm ở một điểm có diện tích bằng nhau, bỏ lỡ điểm đối đúng', 'Lặp vô hạn', 'Vẫn luôn đúng', 'Chạy chậm thành O(n²) nhưng đúng'],
    answer: 0,
    explain: 'Hai đỉnh liên tiếp cùng khoảng cách tới cạnh cho diện tích bằng nhau, j dừng ở đỉnh đầu dù đỉnh sau mới dẫn tới phần còn lại. Dùng bao lồi ngặt (bỏ điểm thẳng hàng) tránh được.',
  },
  {
    q: 'Bài nào sau đây cũng giải được bằng thước kẹp xoay?',
    options: ['Bề rộng nhỏ nhất của tập điểm (khoảng cách nhỏ nhất giữa hai đường song song kẹp tập)', 'Cặp điểm gần nhất', 'Diện tích hợp các hình chữ nhật', 'Sắp xếp theo góc'],
    answer: 0,
    explain: 'Bề rộng = min theo mọi cạnh bao của khoảng cách từ điểm đối tới cạnh: cùng vòng lặp, lấy min thay vì max.',
  },
];

import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Trong chuỗi đơn điệu, khi nào bỏ đỉnh cuối của ngăn xếp?',
    options: ['Khi hai đỉnh cuối và điểm mới không rẽ trái (tích có hướng ≤ 0)', 'Khi điểm mới có x lớn hơn', 'Khi ngăn xếp có hơn 3 phần tử', 'Khi điểm mới xa gốc toạ độ hơn'],
    answer: 0,
    explain: 'Bao ngược chiều kim đồng hồ chỉ rẽ trái. Rẽ phải hoặc thẳng hàng thì đỉnh giữa nằm trong hoặc trên cạnh bao.',
  },
  {
    q: 'Đổi điều kiện bỏ từ "≤ 0" thành "< 0" thì kết quả khác gì?',
    options: ['Giữ lại các điểm thẳng hàng nằm giữa cạnh bao', 'Bao không còn lồi', 'Thuật toán chạy O(n²)', 'Không khác gì'],
    answer: 0,
    explain: 'Với "< 0" chỉ bỏ khi rẽ phải; điểm thẳng hàng trên cạnh vẫn được giữ. Bài này yêu cầu không tính các điểm đó nên dùng "≤ 0".',
  },
  {
    q: 'Vì sao mỗi lượt (dưới hoặc trên) chỉ tốn O(n) sau khi đã sắp xếp?',
    options: ['Mỗi điểm được đẩy vào một lần và bị bỏ tối đa một lần', 'Vì vòng while chỉ chạy tối đa 1 lần', 'Vì bao có ít đỉnh', 'Vì tích có hướng tính O(1)'],
    answer: 0,
    explain: 'Tổng số lần pop không vượt số lần push = n. Phần tốn nhất là sắp xếp O(n log n).',
  },
  {
    q: 'Mọi điểm thẳng hàng (n ≥ 2 điểm phân biệt). Chuỗi đơn điệu trả về gì?',
    options: ['Hai đầu mút của đoạn', 'Mọi điểm', 'Danh sách rỗng', 'Một điểm'],
    answer: 0,
    explain: 'Điểm giữa bị bỏ vì thẳng hàng; nửa dưới còn [đầu, cuối], nửa trên còn [cuối, đầu]. Bỏ điểm lặp được hai đầu mút, diện tích 0.',
  },
];

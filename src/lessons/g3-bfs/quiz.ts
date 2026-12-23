import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Tại một thời điểm bất kỳ, khoảng cách của các đỉnh trong hàng đợi BFS có dạng nào?',
    options: ['Chỉ gồm hai giá trị liên tiếp d và d + 1, các đỉnh lớp d đứng trước', 'Tuỳ ý', 'Tất cả bằng nhau', 'Giảm dần'],
    answer: 0,
    explain: 'Đỉnh lấy ra ở lớp d chỉ đẩy vào đỉnh lớp d + 1, và đi sau mọi đỉnh lớp d còn lại.',
  },
  {
    q: 'Vì sao lần đầu chạm tới v thì dist[v] đã là ngắn nhất?',
    options: ['Các đỉnh được lấy theo khoảng cách không giảm, nên đỉnh u chạm tới v đầu tiên có dist nhỏ nhất trong các đỉnh kề của v', 'Vì v có số hiệu nhỏ', 'Vì cạnh có trọng số 1', 'Không phải lúc nào cũng đúng'],
    answer: 0,
    explain: 'Nếu có đường ngắn hơn, đỉnh đứng trước v trên đường đó có dist nhỏ hơn dist[u] nên đã được lấy ra và chạm v trước.',
  },
  {
    q: 'BFS có tìm được đường đi ngắn nhất khi cạnh có trọng số 1 hoặc 2 không?',
    options: ['Không trực tiếp; cần tách cạnh nặng 2 thành hai cạnh, hoặc dùng Dijkstra / BFS 0-1', 'Có, như bình thường', 'Có nếu đổi hàng đợi thành ngăn xếp', 'Chỉ khi đồ thị là cây'],
    answer: 0,
    explain: 'BFS chỉ đếm số cạnh. Trọng số khác nhau phá vỡ tính "lấy theo khoảng cách tăng dần".',
  },
  {
    q: 'Số đường đi ngắn nhất có thể lớn tới mức nào trên đồ thị 2·10^5 đỉnh?',
    options: ['Hàm mũ theo n, nên đề yêu cầu lấy dư', 'Không quá m', 'Không quá n²', 'Luôn bằng 1'],
    answer: 0,
    explain: 'Các lớp 4 đỉnh nối đầy đủ: mỗi lớp nhân số cách lên 4, cỡ 4^(n/4).',
  },
];

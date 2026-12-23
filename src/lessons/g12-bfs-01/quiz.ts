import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Vì sao cạnh trọng số 0 phải đẩy vào đầu deque?',
    options: ['Đỉnh mới có cùng khoảng cách với đỉnh vừa lấy, là mức nhỏ nhất, phải được lấy ra trước các đỉnh mức sau', 'Để tiết kiệm bộ nhớ', 'Để không bị thăm lại', 'Vì deque chỉ cho thêm vào đầu'],
    answer: 0,
    explain: 'Deque luôn có dạng [mức d …, mức d + 1 …]. Đẩy đỉnh mức d vào đầu giữ đúng thứ tự tăng dần.',
  },
  {
    q: 'BFS thường (queue) trên đồ thị trọng số 0/1 có cho đáp án đúng không?',
    options: ['Không: đỉnh tới qua cạnh 0 có thể bị lấy ra sau đỉnh mức lớn hơn', 'Có, luôn đúng', 'Có, nếu đồ thị vô hướng', 'Có, nếu không có cạnh 0'],
    answer: 0,
    explain: 'Có cạnh 0 thì "số cạnh ít nhất" không còn trùng với "tổng phí nhỏ nhất". Nếu không có cạnh 0 (mọi cạnh 1) thì BFS thường đúng.',
  },
  {
    q: 'Một đỉnh có thể được lấy ra khỏi deque mấy lần?',
    options: ['Có thể nhiều hơn 1 (bản cũ), nhưng tổng số lần đẩy vẫn O(m)', 'Đúng 1 lần', 'Tối đa 2 lần', 'Không giới hạn, có thể lặp vô hạn'],
    answer: 0,
    explain: 'Mỗi lần đẩy ứng với một lần giãn thành công một cạnh; mỗi cạnh giãn thành công tối đa một lần theo mỗi chiều khi lấy đỉnh theo thứ tự tăng.',
  },
  {
    q: 'So với Dijkstra dùng heap, BFS 0-1…',
    options: ['nhanh hơn: O(n + m) thay vì O(m log n), nhưng chỉ dùng được với trọng số 0 và 1', 'chậm hơn', 'dùng được với trọng số bất kỳ', 'không cần mảng dist'],
    answer: 0,
    explain: 'Deque thay heap vì chỉ có hai mức khoảng cách cùng lúc. Mở rộng: trọng số 0..k dùng k + 1 hàng đợi (Dial).',
  },
];

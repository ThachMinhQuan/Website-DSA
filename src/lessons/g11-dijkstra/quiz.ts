import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Vì sao Dijkstra cần trọng số không âm?',
    options: [
      'Vì heap không chứa được số âm',
      'Vì lập luận "đường nào khác tới u cũng đi qua một đỉnh chưa chốt có dist ≥ dist[u], nên không ngắn hơn" cần mỗi cạnh đi tiếp không làm đường ngắn lại',
      'Vì số âm làm tràn số',
      'Vì đồ thị có cạnh âm luôn có chu trình âm',
    ],
    answer: 1,
    explain: 'Với cạnh âm, một đường đi vòng qua đỉnh chưa chốt có thể ngắn hơn sau khi cộng cạnh âm. Đỉnh bị chốt quá sớm và các đỉnh sau nó bị tính sai. Dùng Bellman-Ford (bài G13).',
  },
  {
    q: 'Trong C++, khai báo priority_queue<pair<long long, int>> pq; (không có greater) rồi dùng như code mẫu thì sao?',
    options: [
      'Vẫn đúng và nhanh như cũ',
      'Heap trả về cặp lớn nhất trước: đỉnh bị chốt với khoảng cách chưa nhỏ nhất, kết quả sai',
      'Không biên dịch được',
      'Chỉ sai khi có cạnh trọng số 0',
    ],
    answer: 1,
    explain: 'priority_queue mặc định là heap lớn nhất. Cần greater<> hoặc đẩy vào −dist.',
  },
  {
    q: 'Mỗi lần giãn thành công một cạnh, ta đẩy một cặp mới vào heap. Heap chứa tối đa bao nhiêu cặp?',
    options: ['n', 'm + 1', 'n · m', '2^n'],
    answer: 1,
    explain: 'Mỗi cạnh u → v chỉ được xét đúng một lần, khi u bị chốt, nên giãn thành công không quá m lần. Cộng thêm cặp ban đầu (0, s).',
  },
  {
    q: 'Đồ thị không trọng số (mọi cạnh nặng 1). Nên dùng gì để tìm đường đi ngắn nhất?',
    options: ['Dijkstra với heap', 'BFS: O(n + m), không cần heap', 'Floyd-Warshall', 'Quay lui'],
    answer: 1,
    explain: 'Khi mọi cạnh bằng nhau, hàng đợi thường của BFS đã lấy ra đỉnh theo đúng thứ tự khoảng cách. Dijkstra vẫn đúng nhưng chậm hơn và dài hơn.',
  },
];

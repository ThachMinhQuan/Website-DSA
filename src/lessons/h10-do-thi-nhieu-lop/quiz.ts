import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Vì sao không thể chạy Dijkstra thường rồi miễn phí K cạnh đắt nhất trên đường tìm được?',
    options: ['Đường tốt nhất khi có phiếu có thể là đường khác hẳn (đi đường có một cạnh rất đắt nhưng còn lại rất rẻ)', 'Vì Dijkstra sai với trọng số 0', 'Làm vậy luôn đúng', 'Vì không biết cạnh nào đắt nhất'],
    answer: 0,
    explain: 'Ví dụ 2: đường rẻ nhất khi không có phiếu là 1–3–2–5 (15), miễn cạnh đắt nhất của nó còn 6; nhưng đi 1–3–4–5 và miễn cạnh 20 thì chỉ tốn 2.',
  },
  {
    q: 'Trạng thái của bài gồm những gì?',
    options: ['(số phiếu đã dùng, thành phố hiện tại)', 'Chỉ thành phố hiện tại', '(thành phố, cạnh vừa đi)', '(thành phố, tổng tiền)'],
    answer: 0,
    explain: 'Chỉ cần biết đang ở đâu và còn bao nhiêu phiếu là quyết định được tương lai.',
  },
  {
    q: 'Đồ thị trạng thái có bao nhiêu đỉnh và cạnh?',
    options: ['(K + 1) · n đỉnh, khoảng 4 · (K + 1) · m cạnh có hướng', 'n đỉnh, m cạnh', 'n · m đỉnh', '2^K · n đỉnh'],
    answer: 0,
    explain: 'Mỗi lớp một bản sao n đỉnh; mỗi đường vô hướng cho 2 cạnh trong lớp và 2 cạnh sang lớp sau.',
  },
  {
    q: 'Trọng số 0 của cạnh "dùng phiếu" có làm Dijkstra sai không?',
    options: ['Không: Dijkstra chỉ cần trọng số không âm', 'Có, phải dùng Bellman-Ford', 'Có, phải dùng BFS 0-1', 'Chỉ sai khi K > 1'],
    answer: 0,
    explain: 'Trọng số 0 vẫn không âm. Nếu mọi giá vé đều là 1 thì có thể dùng BFS 0-1 (G12) nhanh hơn.',
  },
];

import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Thứ tự tô pô tồn tại khi và chỉ khi đồ thị có hướng…',
    options: ['không có chu trình (là DAG)', 'liên thông', 'có đúng một đỉnh bậc vào 0', 'có số cạnh ít hơn số đỉnh'],
    answer: 0,
    explain: 'Có vòng thì các đỉnh trên vòng không đỉnh nào đứng trước được. Không có vòng thì Kahn luôn tìm được đỉnh bậc vào 0.',
  },
  {
    q: 'Thay heap bằng queue thường thì sao?',
    options: ['Vẫn là thứ tự tô pô hợp lệ, nhưng không chắc nhỏ nhất theo từ điển', 'Sai, có thể vi phạm điều kiện', 'Không phát hiện được vòng', 'Chậm hơn'],
    answer: 0,
    explain: 'Bất kỳ đỉnh bậc vào 0 nào cũng lấy được; heap chỉ để chọn đúng đáp án nhỏ nhất. Queue còn nhanh hơn: O(n + m).',
  },
  {
    q: 'Làm sao biết thứ tự tô pô là duy nhất?',
    options: ['Trong suốt quá trình, heap/queue không bao giờ có từ 2 đỉnh trở lên', 'Khi m = n − 1', 'Khi chỉ có một đỉnh bậc vào 0 lúc đầu', 'Không thể biết'],
    answer: 0,
    explain: 'Có 2 lựa chọn cùng lúc thì đổi chỗ chúng vẫn hợp lệ. Luôn chỉ 1 lựa chọn nghĩa là có đường đi qua mọi đỉnh.',
  },
  {
    q: 'Kahn trả về 4 đỉnh trên đồ thị 6 đỉnh. Kết luận gì?',
    options: ['Đồ thị có vòng; 2 đỉnh còn lại nằm trên vòng hoặc đi ra từ vòng', 'Hai đỉnh còn lại không có cạnh', 'Cài đặt sai', 'Hai đỉnh còn lại bậc vào 0'],
    answer: 0,
    explain: 'Các đỉnh còn lại có bậc vào > 0 mãi; đi ngược các cạnh vào trong nhóm này không bao giờ dừng, nên phải gặp vòng. Có thể có đỉnh chỉ "bị vòng chặn" chứ không nằm trên vòng.',
  },
];

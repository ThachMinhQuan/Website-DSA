import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Vì sao số lần tia cắt biên lẻ thì điểm ở trong?',
    options: ['Mỗi lần cắt đổi trong ↔ ngoài, và đầu xa của tia chắc chắn ở ngoài', 'Vì đa giác có số cạnh lẻ', 'Vì tia luôn cắt ít nhất một cạnh', 'Chỉ đúng với đa giác lồi'],
    answer: 0,
    explain: 'Đi ngược từ vô cùng (ngoài) về Q, mỗi lần qua biên đổi trạng thái. Lẻ lần đổi thì Q ở trong. Đúng với mọi đa giác đơn.',
  },
  {
    q: 'Tia đi qua đúng một đỉnh. Quy tắc nửa mở (y > qy và y ≤ qy) xử lý thế nào?',
    options: ['Đếm đỉnh đó đúng một lần nếu hai cạnh ở hai phía tia, 0 hoặc 2 lần nếu cùng phía', 'Luôn đếm 2 lần', 'Luôn bỏ qua', 'Phải dời tia đi một chút'],
    answer: 0,
    explain: 'Đỉnh có y = qy được coi như hơi thấp hơn tia. Hai cạnh đi lên và xuống ở hai phía thì một cạnh vắt qua; cùng phía thì 0 hoặc 2, không đổi tính chẵn lẻ, đúng như hình học.',
  },
  {
    q: 'Nếu bỏ bước kiểm tra biên, điểm nằm trên cạnh sẽ ra kết quả gì?',
    options: ['Có thể TRONG hoặc NGOAI tuỳ cạnh, không ổn định', 'Luôn TRONG', 'Luôn NGOAI', 'Chương trình lỗi'],
    answer: 0,
    explain: 'Quy tắc nửa mở coi biên dưới/trái thuộc một phía, biên trên/phải thuộc phía kia. Nên phải kiểm tra biên riêng trước.',
  },
  {
    q: 'Với đa giác lồi n đỉnh và q điểm hỏi lớn (10^5), cách nào nhanh hơn O(n·q)?',
    options: ['Tìm nhị phân hình quạt quanh một đỉnh: O(log n) mỗi điểm', 'Tia theo hướng ngẫu nhiên', 'Sắp xếp các điểm hỏi', 'Không có cách nào'],
    answer: 0,
    explain: 'Chia đa giác lồi thành các tam giác quạt từ P1, tìm nhị phân tam giác chứa góc của Q, rồi xét hướng với cạnh đối diện.',
  },
];

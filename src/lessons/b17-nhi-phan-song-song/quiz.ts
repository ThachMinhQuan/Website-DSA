import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Tìm nhị phân riêng cho từng cây tốn bao nhiêu nếu mỗi lần kiểm phải áp dụng lại các ngày 1..mid?',
    options: ['O(n · log m · m log n): mỗi cây log m lần, mỗi lần quét tới m ngày', 'O(n log m)', 'O(m log n)', 'O((n + m) log m log n)'],
    answer: 0,
    explain: 'Mỗi lần kiểm cần trạng thái sau mid ngày, phải dựng lại từ đầu. Song song hóa dùng chung một lần quét cho mọi cây trong cùng vòng.',
  },
  {
    q: 'Điều kiện nào làm tìm nhị phân song song dùng được ở bài TUOICAY?',
    options: [
      'Với mỗi cây, "đủ nước sau t ngày" đơn điệu theo t (v ≥ 1 nên nước chỉ tăng)',
      'Các cây có nhu cầu khác nhau',
      'Các đoạn tưới không giao nhau',
      'm là lũy thừa của 2',
    ],
    answer: 0,
    explain: 'Giống tìm nhị phân theo đáp án (B7): cần tính đơn điệu. Nếu có ngày rút bớt nước, "đủ" có thể bật tắt và không tìm nhị phân được.',
  },
  {
    q: 'm = 1000 ngày. Có bao nhiêu vòng quét?',
    options: ['Khoảng 10 (⌈log2 1001⌉)', '1000', '1', 'Khoảng 32'],
    answer: 0,
    explain: 'Mỗi vòng khoảng [lo, hi] của mọi cây co một nửa. Khoảng ban đầu dài m + 1 nên cần khoảng log2(m + 1) vòng.',
  },
  {
    q: 'Vì sao phải kiểm các cây theo đúng ngày mid của chúng trong lần quét, chứ không kiểm hết sau khi quét xong?',
    options: [
      'Sau khi quét xong, Fenwick chứa tổng của cả m ngày, không còn trạng thái sau mid ngày',
      'Vì kiểm sau sẽ chậm hơn',
      'Vì thứ tự in kết quả',
      'Không cần, kiểm lúc nào cũng được',
    ],
    answer: 0,
    explain: 'Lần quét đi qua lần lượt trạng thái sau ngày 1, 2, …, m. Mỗi cây phải được hỏi đúng lúc trạng thái là "sau mid ngày" của nó.',
  },
];

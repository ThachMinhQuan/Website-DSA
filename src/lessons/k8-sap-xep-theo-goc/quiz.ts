import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Vì sao không so sánh mọi cặp điểm chỉ bằng dấu tích có hướng?',
    options: ['Hai hướng cách nhau hơn 180° cho dấu ngược, phép so không còn bắc cầu', 'Tích có hướng dễ tràn số', 'Tích có hướng chậm hơn atan2', 'Vì tích có hướng không phân biệt được cùng hướng'],
    answer: 0,
    explain: 'Ví dụ A ở 10°, B ở 120°, C ở 250°: A trước B, B trước C, nhưng C × A > 0 cho "C trước A". Chia hai nửa trước giúp mọi cặp cùng nửa cách nhau dưới 180°.',
  },
  {
    q: 'Điểm (−5, 0) thuộc nửa nào theo quy ước của bài?',
    options: ['Nửa dưới (góc 180°)', 'Nửa trên', 'Không thuộc nửa nào', 'Tuỳ điểm còn lại'],
    answer: 0,
    explain: 'half = 1 khi y < 0 hoặc (y = 0 và x < 0). Góc 180° là điểm đầu của nửa dưới [180°, 360°).',
  },
  {
    q: 'Dùng atan2 để sắp có thể sai ở đâu?',
    options: ['Hai hướng rất gần nhau (toạ độ lớn) cho cùng giá trị double hoặc đảo thứ tự', 'atan2 không xử lý được x = 0', 'atan2 trả về độ chứ không phải radian', 'Không sai, chỉ chậm'],
    answer: 0,
    explain: '(10^6, 1) và (10^6 − 1, 1) lệch góc khoảng 10^−12 rad, gần giới hạn độ chính xác double. Tích có hướng số nguyên luôn đúng.',
  },
  {
    q: 'Trong cùng một nửa, a × b > 0 nghĩa là gì?',
    options: ['b có góc lớn hơn a: a đứng trước', 'a có góc lớn hơn b: b đứng trước', 'a và b cùng hướng', 'a xa gốc hơn b'],
    answer: 0,
    explain: 'a × b > 0: quay từ a sang b ngược chiều kim đồng hồ (dưới 180°), b ở sau a trên vòng quét.',
  },
];

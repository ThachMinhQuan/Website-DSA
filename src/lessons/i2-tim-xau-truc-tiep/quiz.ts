import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'T dài n, P dài m (m ≤ n). Có bao nhiêu vị trí đặt mẫu?',
    options: ['n − m + 1', 'n', 'n − m', 'n · m'],
    answer: 0,
    explain: 'i chạy từ 0 đến n − m để mẫu không thò ra ngoài: n − m + 1 giá trị.',
  },
  {
    q: 'T = "AAAA", P = "AA". Cách trực tiếp in ra bao nhiêu lần xuất hiện?',
    options: ['3', '2', '4', '1'],
    answer: 0,
    explain: 'Các vị trí 1, 2, 3 đều khớp; chúng chồng lên nhau nhưng vẫn được đếm vì mẫu chỉ dịch đi 1 mỗi lần.',
  },
  {
    q: 'Dữ liệu nào làm cách trực tiếp chậm nhất?',
    options: ['T = AAA…A, P = AA…AC', 'T và P ngẫu nhiên trên A, C, G, T', 'P dài hơn T', 'P chỉ có một ký tự'],
    answer: 0,
    explain: 'Ở mọi vị trí, m − 1 ký tự đầu khớp rồi mới lệch ở ký tự cuối: gần n · m phép so sánh. Dữ liệu ngẫu nhiên thường lệch ngay ký tự đầu.',
  },
  {
    q: 'Vì sao vòng so dừng ngay ở ký tự lệch đầu tiên?',
    options: ['Một ký tự lệch là đủ biết vị trí này không khớp, so tiếp là thừa', 'Để kết quả đúng hơn', 'Vì C++ bắt buộc', 'Để đếm được lần chồng nhau'],
    answer: 0,
    explain: 'Khớp đòi hỏi mọi ký tự bằng nhau; dừng sớm không đổi kết quả mà giảm số phép so sánh trên dữ liệu thường gặp.',
  },
];

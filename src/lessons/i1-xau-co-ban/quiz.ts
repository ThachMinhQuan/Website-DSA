import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Dòng "  ab   c " có bao nhiêu từ?',
    options: ['2', '3', '6', '5'],
    answer: 0,
    explain: 'Dấu cách thừa ở đầu, cuối, giữa đều bị bỏ qua: hai từ "ab" và "c".',
  },
  {
    q: 'Kiểm tra từ dài k có đối xứng bằng hai con trỏ cần tối đa bao nhiêu phép so sánh?',
    options: ['⌊k/2⌋', 'k', 'k²', 'k − 1'],
    answer: 0,
    explain: 'Mỗi phép so sánh xử lý một cặp (l, r) từ hai đầu; dừng khi l ≥ r.',
  },
  {
    q: 'Vì sao dùng mảng đếm 26 ô thay vì map?',
    options: ['Chỉ có 26 chữ thường: chỉ số s[j] − \'a\' truy cập O(1), gọn và nhanh', 'Map không đếm được', 'Mảng tự sắp xếp', 'Không có lý do'],
    answer: 0,
    explain: 'Khi bảng chữ nhỏ và cố định, mảng đếm là lựa chọn tự nhiên; map hợp khi khoá lớn hoặc thưa.',
  },
  {
    q: 'Hai chữ cùng xuất hiện nhiều nhất, đoạn code tìm max chỉ đổi khi cnt[c] > cnt[best]. In chữ nào?',
    options: ['Chữ đứng trước trong bảng chữ cái', 'Chữ đứng sau', 'Ngẫu nhiên', 'Cả hai'],
    answer: 0,
    explain: 'Duyệt c tăng dần và chỉ đổi khi lớn hơn hẳn: chữ gặp trước (nhỏ hơn) được giữ.',
  },
];

import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Vì sao bảng thưa trả lời min trên đoạn trong O(1) nhưng tổng trên đoạn thì không?',
    options: ['Hai khối chồng nhau: min không đổi khi tính trùng, tổng thì bị cộng hai lần', 'Tổng có thể tràn số', 'Tổng cần sắp xếp trước', 'Không có lý do'],
    answer: 0,
    explain: 'Phép cần có tính "lấy hai lần như một lần": min, max, gcd, and, or. Tổng trên đoạn dùng mảng cộng dồn (B9) là đủ.',
  },
  {
    q: 'Đoạn dài 12. Hai khối dùng để trả lời dài bao nhiêu?',
    options: ['8', '4', '6', '16'],
    answer: 0,
    explain: 'k = ⌊log2 12⌋ = 3, khối dài 8. Hai khối 8 đặt ở hai đầu phủ 12 ô, chồng 4 ô.',
  },
  {
    q: 'Mảng thay đổi giá trị giữa các câu hỏi. Bảng thưa còn dùng được không?',
    options: ['Không: một phần tử nằm trong tới O(n) ô, sửa quá đắt', 'Có, sửa O(1)', 'Có, sửa O(log n)', 'Chỉ khi n là lũy thừa của 2'],
    answer: 0,
    explain: 'Mảng động thì dùng cây phân đoạn (F15) hoặc Fenwick (F13).',
  },
  {
    q: 'n = 2·10^5. Bảng có khoảng bao nhiêu ô?',
    options: ['Khoảng 3,6·10^6 (18 tầng)', 'Khoảng 4·10^5', 'Khoảng 4·10^10', 'Đúng n'],
    answer: 0,
    explain: '⌊log2 n⌋ + 1 = 18 tầng, mỗi tầng tối đa n ô: O(n log n) bộ nhớ.',
  },
];

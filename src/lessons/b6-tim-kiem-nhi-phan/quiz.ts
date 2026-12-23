import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Dãy a = 2 4 4 4 8 (đánh số từ 0). lower_bound(4) và upper_bound(4) lần lượt là bao nhiêu?',
    options: ['1 và 3', '1 và 4', '0 và 4', '1 và 5'],
    answer: 1,
    explain: 'Phần tử đầu tiên ≥ 4 là a[1]; phần tử đầu tiên > 4 là a[4] = 8. Số lần xuất hiện của 4 là 4 − 1 = 3.',
  },
  {
    q: 'Mảng có n = 1 000 000 phần tử đã sắp xếp. Tìm kiếm nhị phân cần nhiều nhất khoảng bao nhiêu lần so sánh?',
    options: ['1 000', '20', '500 000', '1 000 000'],
    answer: 1,
    explain: 'Mỗi lần so sánh, vùng chưa xét giảm còn một nửa. 2^20 ≈ 1 048 576 > 10^6 nên khoảng 20 lần là đủ.',
  },
  {
    q: 'Đoạn code: while (lo < hi) { mid = (lo + hi) / 2; if (a[mid] < x) lo = mid; else hi = mid - 1; } có vấn đề gì?',
    options: [
      'Không có vấn đề',
      'Có thể lặp vô hạn khi hi = lo + 1 và a[lo] < x',
      'Luôn trả về vị trí sai lệch một đơn vị nhưng vẫn dừng',
      'Chỉ sai khi mảng có phần tử âm',
    ],
    answer: 1,
    explain: 'Khi hi = lo + 1 thì mid = lo. Nếu a[mid] < x thì lo = mid không đổi, vòng lặp không bao giờ thu hẹp. Phải gán lo = mid + 1.',
  },
  {
    q: 'Bài nào KHÔNG nên dùng tìm kiếm nhị phân trên mảng?',
    options: [
      'Có 10^5 truy vấn hỏi số phần tử ≤ x trên một mảng cố định',
      'Mảng chưa sắp xếp, chỉ có đúng một truy vấn tìm x',
      'Đếm số phần tử nằm trong đoạn [L, R] của mảng đã sắp xếp',
      'Tìm phần tử nhỏ nhất ≥ x trong mảng đã sắp xếp',
    ],
    answer: 1,
    explain: 'Sắp xếp tốn O(n log n), lớn hơn O(n) của một lần tìm tuần tự. Tìm nhị phân chỉ có lợi khi mảng đã sắp hoặc có nhiều truy vấn.',
  },
];

import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Đếm phân phối dãy 3 1 3 0 2 (giá trị từ 0 đến 3). Sau bước cộng dồn của code, cnt[3] bằng bao nhiêu?',
    options: ['3', '2', '5', '1'],
    answer: 0,
    explain: 'cnt[3] là số phần tử có giá trị nhỏ hơn 3: các số 1, 0, 2. Vậy hai số 3 sẽ được đặt ở vị trí 3 và 4.',
  },
  {
    q: 'Sắp xếp theo cơ số LSD xét chữ số hàng đơn vị trước. Vì sao mỗi lượt phải ổn định?',
    options: [
      'Để thứ tự theo các chữ số thấp (đã sắp ở lượt trước) được giữ lại giữa các số có cùng chữ số đang xét',
      'Để chạy nhanh hơn',
      'Để không cần mảng phụ',
      'Không cần ổn định',
    ],
    answer: 0,
    explain: '45 và 42 cùng chữ số hàng chục 4. Lượt hàng đơn vị đã đặt 42 trước 45; lượt hàng chục phải giữ thứ tự đó.',
  },
  {
    q: 'n = 10^6 số, mỗi số dưới 10^9. Sắp theo cơ số 1000 tốn khoảng bao nhiêu phép tính?',
    options: ['Khoảng 3·(10^6 + 1000) ≈ 3·10^6', 'Khoảng 10^9', 'Khoảng 2·10^7 (n log n)', 'Khoảng 10^12'],
    answer: 0,
    explain: '3 lượt, mỗi lượt duyệt n phần tử hai lần và mảng đếm 1000 ô một lần.',
  },
  {
    q: 'Vì sao không dùng thẳng đếm phân phối (cơ số = max + 1) cho số tới 10^9?',
    options: ['Mảng đếm cần 10^9 ô, quá nhiều bộ nhớ và thời gian', 'Vì đếm phân phối không ổn định', 'Vì số lớn không chia lấy dư được', 'Dùng được, không vấn đề gì'],
    answer: 0,
    explain: 'Đếm phân phối tốn O(n + giá trị lớn nhất). Chia số thành vài chữ số cơ số nhỏ giữ mảng đếm ngắn.',
  },
];

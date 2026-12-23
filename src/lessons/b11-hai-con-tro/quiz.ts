import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Vòng while bên trong vòng for. Vì sao cả chương trình vẫn chạy O(n)?',
    options: ['l chỉ tiến, không lùi, nên while chạy tổng cộng không quá n lần', 'Vì while chỉ chạy một lần mỗi vòng for', 'Vì S nhỏ', 'Thực ra là O(n²)'],
    answer: 0,
    explain: 'Đếm theo tổng: mỗi lần while chạy là một lần l++, mà l đi từ 0 tới tối đa n. Cộng với n bước của r: không quá 2n.',
  },
  {
    q: 'Dãy có số âm, ví dụ 5, −10, 4, S = 3. Cửa sổ trượt cho đoạn dài nhất tổng ≤ S có còn đúng không?',
    options: [
      'Không: bỏ phần tử đầu có thể làm tổng tăng, tính đơn điệu mất',
      'Có, vẫn đúng',
      'Đúng nếu sắp xếp dãy trước',
      'Đúng nếu S ≥ 0',
    ],
    answer: 0,
    explain: 'Tại r = 0, tổng 5 > 3 nên l nhảy qua 5. Nhưng đoạn [5, −10, 4] tổng −1 ≤ 3 dài 3 bị bỏ lỡ. Với số âm dùng mảng cộng dồn + cấu trúc khác.',
  },
  {
    q: 'Dãy đã sắp xếp tăng, tìm hai phần tử có tổng bằng X. Hai con trỏ đặt ở đâu?',
    options: ['i ở đầu, j ở cuối; tổng nhỏ thì i++, lớn thì j−−', 'Cả hai ở đầu, cùng tiến', 'i ở giữa, j ở cuối', 'Không dùng được hai con trỏ'],
    answer: 0,
    explain: 'Tổng nhỏ hơn X: a[i] không thể ghép với j nào nhỏ hơn, bỏ i. Tổng lớn hơn X: a[j] không ghép được với i nào lớn hơn, bỏ j. O(n).',
  },
  {
    q: 'a = 2 1 5 1 3 2 4, S = 9. Khi r = 4 (a[4] = 3), cửa sổ là gì?',
    options: ['[2, 4]: 5 + 1 + 3 = 9', '[3, 4]: 1 + 3 = 4', '[1, 4]: 1 + 5 + 1 + 3 = 10', '[0, 4]'],
    answer: 0,
    explain: 'Tại r = 3 cửa sổ [0, 3] tổng 9. Thêm 3: tổng 12, bỏ 2 còn 10, bỏ 1 còn 9 ≤ 9. Cửa sổ [2, 4].',
  },
];

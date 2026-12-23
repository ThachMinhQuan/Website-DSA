import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Dãy 1000, 7, 1000, 52, 7 sau khi nén (chỉ số từ 0, giữ thứ tự) thành gì?',
    options: ['2 0 2 1 0', '0 1 0 2 1', '3 1 3 2 1', '1 0 1 2 0'],
    answer: 0,
    explain: 'vals = 7, 52, 1000. 7 → 0, 52 → 1, 1000 → 2. Thứ tự lớn nhỏ được giữ nguyên.',
  },
  {
    q: 'Vì sao phải sắp xếp trước khi gọi unique?',
    options: ['unique chỉ bỏ các phần tử trùng đứng liền nhau', 'unique tự sắp xếp nhưng chậm', 'Để lower_bound nhanh hơn, unique không cần', 'Không cần, chỉ là thói quen'],
    answer: 0,
    explain: 'unique của C++ gộp các phần tử bằng nhau liên tiếp. Sau sort, các giá trị trùng mới đứng cạnh nhau. Ngoài ra lower_bound cũng cần mảng đã sắp xếp.',
  },
  {
    q: 'Ở bài NENTOADO, vì sao gom r + 1 chứ không gom r?',
    options: [
      'Mảng hiệu cần dấu trừ ngay sau cuối đoạn; r + 1 phải là một mốc có chỉ số',
      'Để vals có số phần tử chẵn',
      'Vì đoạn đánh số từ 1',
      'Gom r cũng được, kết quả như nhau',
    ],
    answer: 0,
    explain: 'Dấu −1 đặt tại r + 1 (bài B10). Nếu r + 1 không có trong vals, lower_bound sẽ trỏ tới mốc lớn hơn và đoạn bị kéo dài sai.',
  },
  {
    q: 'Nén tọa độ không dùng được khi nào?',
    options: [
      'Khi đề hỏi về các điểm không xuất hiện trong dữ liệu và chưa biết trước (truy vấn trực tuyến)',
      'Khi tọa độ âm',
      'Khi tọa độ tới 10^18',
      'Khi có giá trị trùng nhau',
    ],
    answer: 0,
    explain: 'Phải biết trước mọi tọa độ để gom. Tọa độ âm hay rất lớn đều nén được; trùng thì khử. Với truy vấn trực tuyến chưa biết trước, dùng map hoặc cây động.',
  },
];

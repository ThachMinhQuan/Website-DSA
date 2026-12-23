import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Công thức chuyển của cái túi 0/1 là gì?',
    options: [
      'dp[i][j] = dp[i−1][j] + v[i]',
      'dp[i][j] = max(dp[i−1][j], dp[i−1][j − w[i]] + v[i]) khi j ≥ w[i]',
      'dp[i][j] = max(dp[i−1][j], dp[i][j − w[i]] + v[i]) khi j ≥ w[i]',
      'dp[i][j] = dp[i][j−1] + dp[i−1][j]',
    ],
    answer: 1,
    explain: 'Hoặc không chọn vật i (giữ dp[i−1][j]), hoặc chọn nó: dành w[i] chỗ cho vật i, phần còn lại tốt nhất với các vật trước là dp[i−1][j − w[i]]. Phương án thứ ba dùng hàng i nên cho phép lấy vật i nhiều lần: đó là cái túi không giới hạn (E8).',
  },
  {
    q: 'Trong bản một chiều, vì sao vòng j phải chạy từ W giảm dần?',
    options: [
      'Để chạy nhanh hơn',
      'Để khi tính f[j], ô f[j − w[i]] vẫn còn là giá trị của hàng i − 1, nên vật i không bị lấy hai lần',
      'Để kết quả là số chẵn',
      'Vì C++ không cho vòng lặp tăng',
    ],
    answer: 1,
    explain: 'Duyệt giảm thì ô bên trái chưa được cập nhật ở lượt vật i. Duyệt tăng thì f[j − w[i]] có thể đã chứa vật i, và f[j] sẽ lấy vật i lần nữa.',
  },
  {
    q: 'n = 100, W = 10^5. Bảng dp kiểu long long cho cả n + 1 hàng tốn khoảng bao nhiêu bộ nhớ?',
    options: ['800 KB', '8 MB', '80 MB', '800 MB'],
    answer: 2,
    explain: '101 × 100 001 ≈ 10^7 ô, mỗi ô 8 byte, khoảng 80 MB. Vừa 256 MB, nhưng nếu không cần truy vết thì bản một chiều chỉ tốn 800 KB.',
  },
  {
    q: 'Khi truy vết, đang ở ô (i, j) và thấy dp[i][j] khác dp[i−1][j]. Kết luận gì?',
    options: ['Vật i không được chọn', 'Vật i được chọn, đi lên ô (i − 1, j − w[i])', 'Bảng bị tính sai', 'Đi sang trái ô (i, j − 1)'],
    answer: 1,
    explain: 'Nếu không chọn vật i thì dp[i][j] bằng đúng dp[i−1][j]. Giá trị khác đi chỉ có thể đến từ nhánh chọn vật i.',
  },
];

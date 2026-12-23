import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Trong dp[i] = min_j dp[j] + (P[i] − P[j])² + C, phần nào là "hệ số góc" của đường ứng với j?',
    options: ['−2·P[j]', 'P[i]', 'dp[j] + P[j]²', 'P[i]² + C'],
    answer: 0,
    explain: 'Khai triển: −2·P[j]·P[i] + (dp[j] + P[j]²) + P[i]² + C. Biến là x = P[i], hệ số của x là −2·P[j].',
  },
  {
    q: 'Vì sao được bỏ đường ở đầu deque vĩnh viễn?',
    options: ['Truy vấn x chỉ tăng; đường sau dốc xuống hơn nên đã thấp hơn thì thấp hơn mãi', 'Vì đường đầu là đường cũ nhất', 'Vì dp giảm dần', 'Không được, phải giữ lại'],
    answer: 0,
    explain: 'Hai đường có m1 > m2: khi x vượt giao điểm thì đường 2 thấp hơn, với mọi x lớn hơn.',
  },
  {
    q: 'Nếu các truy vấn x không đơn điệu (vẫn thêm đường theo hệ số góc giảm), nên làm gì?',
    options: ['Giữ bao trong mảng, tìm nhị phân trên giao điểm: O(log n) mỗi truy vấn', 'Vẫn dùng con trỏ đầu', 'Không giải được', 'Sắp xếp lại dp'],
    answer: 0,
    explain: 'Không được bỏ ở đầu nữa, nhưng bao vẫn đúng; đường thấp nhất tại x tìm bằng chặt nhị phân. Nếu cả hệ số góc cũng lộn xộn thì dùng cây Li Chao.',
  },
  {
    q: 'Cây Li Chao mỗi nút giữ gì?',
    options: ['Một đường thắng tại điểm giữa đoạn của nút', 'Bao lồi của đoạn', 'Giao điểm hai đường', 'Mọi đường đã thêm'],
    answer: 0,
    explain: 'Thêm đường: so tại điểm giữa, giữ đường thấp hơn ở nút, đẩy đường kia xuống một nửa nơi nó còn có thể thắng. Truy vấn đi từ gốc xuống lá.',
  },
];

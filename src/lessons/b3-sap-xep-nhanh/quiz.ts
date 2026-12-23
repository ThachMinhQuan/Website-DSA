import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Sắp xếp nhanh luôn chọn chốt là phần tử đầu đoạn. Với dãy đã sắp sẵn n phần tử, độ sâu đệ quy và số phép so sánh là bao nhiêu?',
    options: ['Độ sâu khoảng n, khoảng n²/2 phép so sánh', 'Độ sâu log n, khoảng n log n phép so sánh', 'Độ sâu 1, khoảng n phép so sánh', 'Độ sâu n, khoảng n phép so sánh'],
    answer: 0,
    explain: 'Chốt là phần tử nhỏ nhất nên mỗi lần chỉ tách ra một phần tử: đoạn dài n, n − 1, …, 1. Tổng so sánh khoảng n²/2, đệ quy sâu n tầng (dễ tràn ngăn xếp).',
  },
  {
    q: 'Tìm phần tử nhỏ thứ k bằng quickselect (chốt tốt) tốn trung bình bao nhiêu phép so sánh?',
    options: ['O(n)', 'O(n log n)', 'O(k log n)', 'O(n²)'],
    answer: 0,
    explain: 'Mỗi lần chỉ giữ một phía, độ dài giảm còn khoảng một nửa: n + n/2 + n/4 + … ≈ 2n.',
  },
  {
    q: 'Phân hoạch Hoare đoạn [l, r] xong, được i và j với j < i. Ô nào chắc chắn đã đúng vị trí cuối cùng?',
    options: ['Các ô j + 1, …, i − 1 (nếu có), chúng đều bằng chốt', 'Ô l và ô r', 'Ô ở giữa (l + r)/2', 'Không có ô nào'],
    answer: 0,
    explain: 'Mọi ô bên trái đều ≤ p, mọi ô bên phải đều ≥ p, nên các ô ở giữa (bằng p) không bao giờ phải di chuyển nữa.',
  },
  {
    q: 'Dãy 1000 số đều bằng 7. Sắp xếp nhanh với phân hoạch Hoare (đổi cả khi bằng chốt) chạy thế nào?',
    options: ['Chia đôi đều mỗi lần, O(n log n)', 'Mỗi lần chỉ bớt 1 phần tử, O(n²)', 'Lặp vô hạn', 'Không cần so sánh lần nào'],
    answer: 0,
    explain: 'i và j đều dừng ở mỗi ô (vì a[i] = p, a[j] = p), đổi rồi cùng tiến, gặp nhau ở giữa. Nếu chỉ đổi khi khác chốt (hoặc dùng phân hoạch Lomuto) thì mới thành O(n²).',
  },
];

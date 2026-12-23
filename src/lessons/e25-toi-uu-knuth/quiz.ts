import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Tối ưu Knuth chặn khoảng thử k của đoạn (i, j) bằng?',
    options: ['[opt(i, j−1), opt(i+1, j)]', '[i+1, j−1]', '[opt(i−1, j), opt(i, j+1)]', '[opt(i, j) − 1, opt(i, j) + 1]'],
    answer: 0,
    explain: 'Hai đoạn con (i, j−1) và (i+1, j) dài hơn ngắn 1 nên đã tính xong; opt của chúng kẹp opt(i, j).',
  },
  {
    q: 'Vì sao tổng số k phải thử là O(n²)?',
    options: ['Với mỗi độ dài, các khoảng [opt(i,j−1), opt(i+1,j)] nối đuôi nhau, tổng độ dài O(n)', 'Mỗi đoạn chỉ thử 1 giá trị', 'Có n đoạn', 'Vì opt nhỏ hơn log n'],
    answer: 0,
    explain: 'Cộng theo i với cùng độ dài: tổng (opt(i+1, j) − opt(i, j−1) + 1) co về opt(n−len, n−1) − opt(0, len−1) + n ≤ 2n. Có n độ dài.',
  },
  {
    q: 'Trong bài xẻ gỗ, vì sao dp(i, j) cộng thêm x[j] − x[i]?',
    options: ['Lần cắt đầu tiên trên khúc (i, j) cắt khúc dài đúng x[j] − x[i]', 'Để dp tăng dần', 'Do có m vết cắt', 'Phí cố định mỗi lần cắt'],
    answer: 0,
    explain: 'Lần cắt đầu chia khúc thành hai, tốn chiều dài khúc; sau đó hai khúc con độc lập.',
  },
  {
    q: 'Điều kiện đủ thường dùng để áp dụng Knuth cho dp(i,j) = min dp(i,k) + dp(k,j) + w(i,j)?',
    options: ['w thoả tứ giác và đơn điệu theo bao hàm đoạn', 'w luôn dương', 'w là hằng số', 'n nhỏ hơn 100'],
    answer: 0,
    explain: 'w(a,c) + w(b,d) ≤ w(a,d) + w(b,c) và w(b,c) ≤ w(a,d) khi [b,c] ⊆ [a,d]. Ở đây w = x[j] − x[i] thoả cả hai (dấu bằng ở tứ giác).',
  },
];

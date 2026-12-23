import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'B = 3. Sau khi lan xong cả 3 bit, F[101] bằng tổng cnt của những mask nào?',
    options: ['000, 001, 100, 101', '101 thôi', '001, 100', 'Mọi mask'],
    answer: 0,
    explain: 'F[mask] = tổng cnt trên mọi tập con của mask. Tập con của 101 là 000, 001, 100, 101.',
  },
  {
    q: 'Vì sao mỗi tập con chỉ được cộng đúng một lần?',
    options: ['Đường từ tập con lên mask bật các bit thiếu theo thứ tự bit tăng là duy nhất', 'Vì có mảng đánh dấu', 'Vì F khởi tạo bằng 0', 'Không, có thể cộng trùng'],
    answer: 0,
    explain: 'Ở bước bit b chỉ bật đúng bit b. Muốn đi từ s lên mask phải bật các bit thiếu, mỗi bit ở đúng bước của nó.',
  },
  {
    q: 'So với duyệt mọi cặp (mask, tập con), SOS nhanh hơn thế nào với B = 18?',
    options: ['B·2^B ≈ 4,7·10⁶ so với 3^B ≈ 3,9·10⁸', 'Như nhau', '2^B so với 4^B', 'Chậm hơn'],
    answer: 0,
    explain: 'Duyệt tập con của mọi mask tốn tổng 3^B; SOS chỉ B·2^B.',
  },
  {
    q: 'Muốn F[mask] = tổng trên mọi tập CHA (superset) của mask thì sửa gì?',
    options: ['Mask có bit b tắt cộng F của mask bật bit b', 'Đổi += thành −=', 'Duyệt bit từ cao xuống', 'Không làm được'],
    answer: 0,
    explain: 'Đảo chiều cạnh: if (!(mask >> b & 1)) F[mask] += F[mask | 1 << b].',
  },
];

import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Hàng 1 đã có 2, 5; cột 1 đã có 1, 9; khối chứa ô (1, 1) đã có 3, 5, 7. Ô (1, 1) của Sudoku 9 × 9 còn điền được những số nào?',
    options: ['4, 6, 8', '4, 6, 8, 9', '1, 4, 6, 8', '4, 6'],
    answer: 0,
    explain: 'Bỏ hợp {1, 2, 3, 5, 7, 9} khỏi 1..9, còn {4, 6, 8}.',
  },
  {
    q: 'Vì sao chọn ô có ít ứng viên nhất thường nhanh hơn nhiều so với điền theo thứ tự hàng?',
    options: ['Nhánh ở gần gốc ít hơn, và ô có 0 ứng viên lộ ra ngay nên cắt sớm', 'Vì quét bảng nhanh hơn', 'Vì không cần quay lui nữa', 'Vì ô đó luôn đúng'],
    answer: 0,
    explain: 'Ô 1 ứng viên được điền không cần đoán. Ô 0 ứng viên được phát hiện ngay ở lời gọi tiếp theo thay vì sau nhiều tầng.',
  },
  {
    q: 'rowM[r] = 0b0100110 (bit 0 là bit phải nhất). Hàng r đã có những số nào?',
    options: ['1, 2, 5', '0, 1, 4', '2, 3, 6', '1, 2, 4'],
    answer: 0,
    explain: 'Các bit bật là 1, 2 và 5. Bit 0 luôn tắt vì số 0 là ô trống.',
  },
  {
    q: 'Khi gỡ số v khỏi ô, code dùng rowM[r] ^= 1 << v. Điều gì đảm bảo phép này tắt đúng bit v?',
    options: ['Bit v chắc chắn đang bật vì chính v vừa được điền vào hàng đó', 'XOR luôn tắt bit', 'Vì v nhỏ hơn n', 'Không đảm bảo, nên dùng &= ~'],
    answer: 0,
    explain: 'Một hàng không có hai số v, nên bit v bật đúng do lần điền này; XOR lần hai trả về như cũ.',
  },
];

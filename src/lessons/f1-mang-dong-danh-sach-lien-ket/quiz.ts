import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Hàng 0 → 3 → 7 → 2 → 0 (0 là lính canh). Gỡ 7 thì những con trỏ nào thay đổi?',
    options: ['nxt[3] = 2 và prv[2] = 3', 'nxt[7] = 0', 'Mọi con trỏ sau 7', 'nxt[0] = 2'],
    answer: 0,
    explain: 'Chỉ hai người hai bên 7 đổi con trỏ để nối thẳng với nhau.',
  },
  {
    q: 'Vì sao dùng lính canh 0?',
    options: ['Đầu và cuối hàng không còn là trường hợp đặc biệt khi chèn, gỡ', 'Để tiết kiệm bộ nhớ', 'Để sắp xếp nhanh hơn', 'Vì người 0 luôn đứng đầu'],
    answer: 0,
    explain: 'Ai cũng có người trước và người sau (có thể là 0), nên cùng một đoạn code xử lý mọi vị trí.',
  },
  {
    q: 'vector tăng gấp đôi dung lượng khi đầy. Thêm n phần tử bằng push_back tốn tổng bao nhiêu lần chép?',
    options: ['Dưới 2n, tức O(1) trung bình mỗi lần', 'n²/2', 'n log n', 'Đúng n'],
    answer: 0,
    explain: 'Các lần chép khi mở rộng: 1 + 2 + 4 + ... + n/2 < n. Cộng n lần ghi: dưới 2n.',
  },
  {
    q: 'Danh sách liên kết kém mảng ở thao tác nào?',
    options: ['Truy cập phần tử thứ k', 'Chèn sau một nút đã biết', 'Gỡ một nút đã biết', 'Duyệt từ đầu tới cuối'],
    answer: 0,
    explain: 'Phải đi lần theo con trỏ k bước: O(k). Mảng truy cập trực tiếp O(1).',
  },
];

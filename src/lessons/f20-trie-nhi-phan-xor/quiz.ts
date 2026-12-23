import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Vì sao duyệt bit từ cao xuống thấp mà không từ thấp lên?',
    options: ['Vì 2^i lớn hơn tổng mọi bit thấp hơn, nên quyết định ở bit cao phải được ưu tiên', 'Vì C++ lưu bit cao trước', 'Thứ tự nào cũng được', 'Để dùng ít bộ nhớ hơn'],
    answer: 0,
    explain: '2^i > 2^(i−1) + … + 1. Chọn tham lam ở bit cao không bao giờ bị bit thấp "bù" lại.',
  },
  {
    q: 'Kho = {3, 10}, x = 5 (0101). Trên 4 bit, ở bit 3 x có bit 0; số nào có bit 3 bằng 1?',
    options: ['10', '3', 'cả hai', 'không số nào'],
    answer: 0,
    explain: '10 = 1010 có bit 3 là 1 nên đi nhánh 1; cuối cùng 5 XOR 10 = 15.',
  },
  {
    q: 'Thêm q số 30 bit. Trie có tối đa bao nhiêu nút?',
    options: ['1 + 30q', '2^30', '30', 'q'],
    answer: 0,
    explain: 'Mỗi số tạo nhiều nhất 30 nút mới, cộng thêm gốc.',
  },
  {
    q: 'Để tìm cặp (i, j) có a[i] XOR a[j] lớn nhất trong một mảng, làm thế nào?',
    options: ['Với mỗi j: hỏi a[j] trên Trie chứa a[1..j−1], rồi thêm a[j]', 'Sắp xếp rồi XOR hai số lớn nhất', 'XOR hai số kề nhau sau khi sắp xếp', 'Chỉ cần XOR toàn mảng'],
    answer: 0,
    explain: 'Đây đúng là chuỗi thao tác của bài: O(n · 30). Sắp xếp không giúp, ví dụ {4, 3, 7}: hai số lớn nhất 7 XOR 4 = 3, nhưng 4 XOR 3 = 7.',
  },
];

import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Mệnh giá 1, 2; S = 3. Đặt mệnh giá ở vòng ngoài thì cnt[3] bằng?',
    options: ['2', '3', '1', '4'],
    answer: 0,
    explain: '1+1+1 và 1+2. Đặt j ở vòng ngoài sẽ đếm thêm 2+1 thành 3.',
  },
  {
    q: 'can = 1011 (bit 0, 1, 3 bật). Sau can |= can << 2, các bit nào bật?',
    options: ['0, 1, 2, 3, 5', '0, 1, 3', '2, 3, 5', '0, 1, 2, 3, 4, 5'],
    answer: 0,
    explain: 'Dịch 2 cho bit 2, 3, 5; OR với 0, 1, 3 được 0, 1, 2, 3, 5.',
  },
  {
    q: 'Vì sao bitset nhanh hơn mảng bool khoảng 64 lần?',
    options: ['Một phép trên số 64 bit xử lý 64 tổng cùng lúc', 'Vì bitset dùng ít vòng lặp hơn về mặt thuật toán', 'Vì bitset được sắp xếp', 'Vì trình biên dịch bỏ qua bit 0'],
    answer: 0,
    explain: 'Độ phức tạp vẫn là O(n·Σa) phép bit, nhưng chia cho độ dài từ máy.',
  },
  {
    q: 'Muốn mỗi mệnh giá dùng không giới hạn mà vẫn chỉ cần biết trả được hay không, dùng gì?',
    options: ['Mảng bool, j tăng dần: ok[j] |= ok[j − x]', 'can |= can << x một lần', 'Đếm cnt rồi lấy cnt > 0 là duy nhất cách', 'Không làm được'],
    answer: 0,
    explain: 'j tăng dần cho phép dùng lại x. Cách đếm cnt cũng được nhưng cnt bị lấy modulo, có thể về 0 dù có cách.',
  },
];

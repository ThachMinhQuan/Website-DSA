import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Hàm tiền tố của P = "abaab" là gì?',
    options: ['0 0 1 1 2', '0 0 1 2 3', '0 1 0 1 2', '0 0 1 1 1'],
    answer: 0,
    explain: '"aba": biên "a" (1). "abaa": biên "a" (1). "abaab": biên "ab" (2).',
  },
  {
    q: 'Vì sao KMP chạy O(n) trên T dù có vòng while lồng trong vòng for?',
    options: ['j tăng tối đa 1 mỗi bước i, mỗi lần lùi giảm j ít nhất 1, nên tổng số lần lùi ≤ n', 'Vòng while chạy tối đa 1 lần', 'Vì π luôn bằng 0', 'Vì T không có ký tự lặp'],
    answer: 0,
    explain: 'Phân tích khấu hao: j không âm, tổng lượng tăng ≤ n nên tổng lượng giảm cũng ≤ n.',
  },
  {
    q: 'Sau khi tìm thấy một lần xuất hiện, đặt j = π[m − 1] thay vì j = 0 để làm gì?',
    options: ['Không bỏ sót các lần xuất hiện chồng nhau', 'Để chạy nhanh hơn nhưng kết quả như nhau', 'Để tránh tràn mảng p', 'Không có tác dụng gì'],
    answer: 0,
    explain: 'Với T = "aaa", P = "aa": j = 0 sau lần khớp đầu thì bỏ sót vị trí 2. Còn p[m] không tồn tại nên không thể để j = m.',
  },
  {
    q: 'Có thể tìm P trong T chỉ bằng hàm tiền tố của một xâu duy nhất. Xâu đó là gì?',
    options: ['P + "#" + T, với # là ký tự không có trong P và T', 'T + P', 'P + P', 'T đảo ngược'],
    answer: 0,
    explain: 'Vị trí có π = |P| trong P#T là chỗ kết thúc một lần xuất hiện; # chặn để π không vượt |P|.',
  },
];

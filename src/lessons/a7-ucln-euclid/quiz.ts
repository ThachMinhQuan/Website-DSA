import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Chạy Euclid với (a, b) = (84, 36). Dãy các cặp (a, b) là gì?',
    options: ['(84, 36) → (36, 12) → (12, 0)', '(84, 36) → (48, 36) → (12, 36) → (12, 0)', '(84, 36) → (36, 48) → (12, 0)', '(84, 36) → (36, 12) → (12, 6) → (6, 0)'],
    answer: 0,
    explain: '84 mod 36 = 12, 36 mod 12 = 0. ƯCLN = 12.',
  },
  {
    q: 'Gọi gcdEuclid(5, 20). Điều gì xảy ra ở vòng lặp đầu tiên?',
    options: ['Trả về 5 ngay', 'r = 5, sau đó (a, b) = (20, 5): hai số đổi chỗ', 'Lỗi chia cho 0', 'Vòng lặp không dừng'],
    answer: 1,
    explain: '5 mod 20 = 5. Gán a = 20, b = 5. Vòng sau: 20 mod 5 = 0, kết quả 5. Không cần tự đổi chỗ trước khi gọi.',
  },
  {
    q: 'ƯCLN(a, b) = 6, a · b = 2160. BCNN(a, b) là bao nhiêu?',
    options: ['360', '2160', '12960', '6'],
    answer: 0,
    explain: 'ƯCLN · BCNN = a · b, nên BCNN = 2160 / 6 = 360.',
  },
  {
    q: 'Cặp nào làm thuật toán Euclid chạy nhiều vòng nhất so với độ lớn của các số?',
    options: ['Hai số bằng nhau', 'Hai số Fibonacci liên tiếp', 'Một số là bội của số kia', 'Hai số nguyên tố lớn'],
    answer: 1,
    explain: 'Với F(k+1), F(k) mỗi phép chia chỉ có thương 1, phần dư là F(k−1): giảm chậm nhất. Dù vậy số vòng vẫn chỉ khoảng 45 với số tới 10^9.',
  },
];

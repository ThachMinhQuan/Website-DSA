import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Mảng hậu tố của "abab" (vị trí từ 1) là gì?',
    options: ['3 1 4 2', '1 3 2 4', '4 2 3 1', '3 4 1 2'],
    answer: 0,
    explain: 'Các hậu tố theo thứ tự: "ab" (3), "abab" (1), "b" (4), "bab" (2).',
  },
  {
    q: 'Sau vòng có độ dài k, vì sao cặp (rank[i], rank[i + k]) đủ để sắp theo 2k ký tự đầu?',
    options: ['2k ký tự đầu của hậu tố i = k ký tự đầu của i nối k ký tự đầu của i + k, mà cả hai đã có hạng', 'Vì rank luôn khác nhau', 'Vì k là luỹ thừa của 2', 'Vì so sánh số nhanh hơn so xâu'],
    answer: 0,
    explain: 'So hai xâu dài 2k là so nửa đầu trước, bằng thì so nửa sau; hạng thay được từng nửa.',
  },
  {
    q: 'Vì sao Kasai chạy O(n)?',
    options: ['h giảm tối đa 1 mỗi bước i, h ≤ n, nên tổng lần tăng h ≤ 2n', 'Vì LCP luôn nhỏ', 'Vì chỉ so ký tự đầu', 'Vì duyệt theo thứ tự mảng hậu tố'],
    answer: 0,
    explain: 'Hậu tố i + 1 có LCP với hậu tố đứng trước nó ≥ LCP của hậu tố i trừ 1. Tổng giảm ≤ n nên tổng tăng ≤ 2n.',
  },
  {
    q: 'Xâu "aaa": tổng LCP là 3. Số xâu con khác nhau?',
    options: ['3', '6', '9', '1'],
    answer: 0,
    explain: 'n(n + 1)/2 − tổng LCP = 6 − 3 = 3: "a", "aa", "aaa".',
  },
];

import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Trong automat hậu tố, hai xâu con thuộc cùng một trạng thái khi nào?',
    options: ['Khi chúng có cùng tập vị trí kết thúc (endpos) trong s', 'Khi chúng cùng độ dài', 'Khi chúng bắt đầu bằng cùng một chữ', 'Khi chúng là hậu tố của nhau'],
    answer: 0,
    explain: 'Mỗi trạng thái là một lớp endpos. Các xâu trong một lớp là hậu tố của nhau với độ dài liên tiếp từ len(link) + 1 đến len.',
  },
  {
    q: 'Vì sao phải tách (clone) trạng thái q?',
    options: ['Vì chỉ phần ngắn của q có thêm vị trí kết thúc mới, phần dài thì không: endpos khác nhau nên không cùng lớp được nữa', 'Để automat có đúng 2n trạng thái', 'Để đếm xâu con nhanh hơn', 'Vì q không có cạnh nào'],
    answer: 0,
    explain: 'Các xâu dài ≤ len(p) + 1 của q là hậu tố của xâu mới; các xâu dài hơn thì không. Bản sao giữ phần ngắn với endpos mới.',
  },
  {
    q: 'Số xâu con khác nhau tính từ automat thế nào?',
    options: ['Tổng len(v) − len(link(v)) trên mọi trạng thái khác gốc', 'Số trạng thái', 'Số cạnh chuyển', 'len của trạng thái cuối'],
    answer: 0,
    explain: 'Trạng thái v chứa đúng các xâu dài len(link(v)) + 1 .. len(v), và mỗi xâu con thuộc đúng một trạng thái.',
  },
  {
    q: 'Automat hậu tố của xâu dài n có tối đa bao nhiêu trạng thái?',
    options: ['2n − 1 (với n ≥ 2)', 'n', 'n(n + 1)/2', '26n'],
    answer: 0,
    explain: 'Mỗi ký tự thêm tối đa hai trạng thái (mới và bản sao), và hai ký tự đầu không tạo bản sao. Số cạnh chuyển tối đa 3n − 4.',
  },
];

import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Xâu "abcba" có pal[2][4] (1-based, "bcb") bằng 1. pal[1][5] bằng?',
    options: ['1, vì s[1] = s[5] và phần giữa đối xứng', '0, vì có chữ c', '1 chỉ khi n chẵn', 'Không xác định được'],
    answer: 0,
    explain: 'a = a và "bcb" đối xứng.',
  },
  {
    q: 'Vì sao vòng ngoài cho l chạy giảm dần?',
    options: ['Ô (l, r) cần các ô ở hàng l + 1, phải tính xong trước', 'Để tìm xâu con trái nhất', 'Để tiết kiệm bộ nhớ', 'Không có lý do'],
    answer: 0,
    explain: 'pal[l+1][r−1], f[l+1][r−1], f[l+1][r] đều thuộc hàng l + 1.',
  },
  {
    q: 'Độ dài dãy con đối xứng dài nhất của "abca"?',
    options: ['3', '2', '4', '1'],
    answer: 0,
    explain: '"aba" hoặc "aca".',
  },
  {
    q: 'Dãy con đối xứng dài nhất của s liên hệ với LCS thế nào?',
    options: ['Bằng LCS(s, s đảo ngược)', 'Bằng LCS(s, s)', 'Bằng n − LCS', 'Không liên quan'],
    answer: 0,
    explain: 'Độ dài bằng nhau. Một dãy con đối xứng là dãy con chung của s và s đảo ngược.',
  },
];

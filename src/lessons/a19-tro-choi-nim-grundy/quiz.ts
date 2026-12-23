import type { QuizQ } from '../types';

export const quiz: QuizQ[] = [
  {
    q: 'Nim thường với ba đống 2, 5, 6. Người đi trước thắng hay thua?',
    options: ['Thắng, vì 2 xor 5 xor 6 = 1 ≠ 0', 'Thua, vì 2 xor 5 xor 6 = 0', 'Thua, vì tổng 2 + 5 + 6 = 13 là số lẻ', 'Thắng, vì có đống chẵn'],
    answer: 0,
    explain: '2 = 010, 5 = 101, 6 = 110. XOR từng cột: 010 xor 101 = 111, 111 xor 110 = 001 = 1 ≠ 0, nên người đi trước thắng.',
  },
  {
    q: 'Mỗi lượt được bốc 1, 2 hoặc 3 viên từ một đống. Grundy của đống x viên bằng bao nhiêu?',
    options: ['x mod 4', 'x mod 3', 'x', 'x mod 2'],
    answer: 0,
    explain: 'g[0] = 0, g[1] = 1, g[2] = 2, g[3] = 3, g[4] = mex{3, 2, 1} = 0, rồi lặp lại với chu kỳ 4.',
  },
  {
    q: 'Nim thường với các đống 3, 4, 5 (XOR = 2). Nước thắng nào sau đây là đúng?',
    options: ['Bốc 2 viên ở đống 3 (còn 1)', 'Bốc 2 viên ở đống 4 (còn 2)', 'Bốc 3 viên ở đống 5 (còn 2)', 'Bốc 1 viên ở đống 5 (còn 4)'],
    answer: 0,
    explain: 'Cần đưa XOR về 0: đống a đổi thành a xor 2. 3 xor 2 = 1 < 3, nên bốc 2 viên ở đống 3. Khi đó 1 xor 4 xor 5 = 0. Đống 4 thành 6, đống 5 thành 7: không bốc được.',
  },
  {
    q: 'Một trạng thái có các nước đi tới những trạng thái có Grundy 0, 1, 3, 4. Grundy của trạng thái này là bao nhiêu?',
    options: ['2', '5', '0', '4'],
    answer: 0,
    explain: 'mex{0, 1, 3, 4} = 2: số tự nhiên nhỏ nhất không có trong tập.',
  },
];

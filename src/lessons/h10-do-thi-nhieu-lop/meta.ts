import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'H10',
  slug: 'h10-do-thi-nhieu-lop',
  title: 'Đường đi ngắn nhất trên đồ thị trạng thái nhiều lớp',
  level: 3,
  time: 'O(K · m log(K · n))',
  space: 'O(K · n)',
  prereq: ['G11'],
  problemFile: 'VEXE',
  examples: [
    { input: '6 7 1\n1 2 4\n1 3 2\n2 4 5\n3 4 8\n4 6 3\n3 5 10\n5 6 1\n', output: '3\n' },
    { input: '5 6 1\n1 2 7\n2 5 9\n1 3 1\n3 4 1\n4 5 20\n2 3 5\n', output: '2\n' },
  ],
  maxTest: 'n = 10^4, m = 2·10^4, K = 10: đường dài đắt qua mọi thành phố cộng cạnh tắt ngẫu nhiên',
};

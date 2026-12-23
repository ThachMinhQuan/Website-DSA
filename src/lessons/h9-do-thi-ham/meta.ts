import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'H9',
  slug: 'h9-do-thi-ham',
  title: 'Đồ thị hàm: chu trình và đuôi',
  level: 3,
  time: 'O(n)',
  space: 'O(n)',
  prereq: ['G7'],
  problemFile: 'CONGTROI',
  examples: [
    { input: '8\n2 3 4 2 4 5 8 7\n', output: '4 3 3 3 4 5 2 2\n' },
    { input: '6\n2 3 1 5 6 4\n', output: '3 3 3 3 3 3\n' },
  ],
  maxTest: 'n = 2·10^5: chu trình 5·10^4 đảo, một đuôi dài 10^5 đảo đổ vào, còn lại là cây nhỏ treo ngẫu nhiên',
};

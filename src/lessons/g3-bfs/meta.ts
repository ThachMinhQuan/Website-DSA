import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'G3',
  slug: 'g3-bfs',
  title: 'Duyệt theo chiều rộng (BFS)',
  level: 1,
  time: 'O(n + m)',
  space: 'O(n + m)',
  prereq: ['G1', 'F4'],
  problemFile: 'TINDON',
  examples: [
    { input: '6 7 1\n1 2\n1 3\n2 4\n3 4\n4 5\n2 3\n4 6\n', output: '0 1\n1 1\n1 1\n2 2\n3 2\n3 2\n' },
    { input: '5 3 2\n1 2\n2 3\n4 5\n', output: '1 1\n0 1\n1 1\n-1 0\n-1 0\n' },
  ],
  maxTest: 'n = m = 2·10^5, các lớp nối đầy đủ nên số đường rất lớn',
};

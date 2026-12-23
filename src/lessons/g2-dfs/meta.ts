import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'G2',
  slug: 'g2-dfs',
  title: 'Duyệt theo chiều sâu (DFS)',
  level: 1,
  time: 'O(n + m log m)',
  space: 'O(n + m)',
  prereq: ['G1', 'F2'],
  problemFile: 'THAMHIEM',
  examples: [
    { input: '5 7\n1 2\n2 3\n3 1\n1 3\n4 3\n4 5\n5 4\n', output: '1 6\n2 5\n3 4\n7 10\n8 9\n3 2 1 1\n' },
    { input: '3 0\n', output: '1 2\n3 4\n5 6\n0 0 0 0\n' },
  ],
  maxTest: 'n = m = 2·10^5, có một đường dài đi qua mọi đỉnh',
};

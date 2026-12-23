import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'F21',
  slug: 'f21-dsu-quay-lui',
  title: 'DSU có quay lui',
  level: 4,
  time: 'O(q log n)',
  space: 'O(n + q)',
  prereq: ['F11', 'F2'],
  problemFile: 'CAUPHAO',
  examples: [
    { input: '5 9\n1 1 2\n1 3 4\n2 1 4\n1 2 3\n2 1 4\n3\n2 1 4\n3\n2 3 4\n', output: 'NO\nYES\nNO\nNO\n' },
    { input: '3 7\n1 1 2\n1 2 3\n1 1 3\n3\n2 1 3\n3\n2 1 3\n', output: 'YES\nNO\n' },
  ],
  maxTest: 'n = q = 2·10^5, nối/hỏi/huỷ ngẫu nhiên',
};

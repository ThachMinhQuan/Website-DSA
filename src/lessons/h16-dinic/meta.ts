import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'H16',
  slug: 'h16-dinic',
  title: 'Luồng cực đại: Dinic',
  level: 4,
  time: 'O(n² · m)',
  space: 'O(n + m)',
  prereq: ['H15'],
  problemFile: 'BANGTHONG',
  examples: [
    { input: '7 10 1 7\n1 2 6\n1 3 4\n2 3 3\n2 4 4\n3 5 5\n4 5 2\n4 7 3\n5 6 6\n6 7 4\n2 6 1\n', output: '7\n' },
    { input: '6 6 1 6\n1 2 5\n1 3 5\n2 4 5\n3 5 5\n5 6 3\n2 5 1\n', output: '3\n' },
  ],
  maxTest: 'n = 1000, m = 10^4: 20 lớp mỗi lớp 50 trạm, cáp dày giữa hai lớp liền kề',
};

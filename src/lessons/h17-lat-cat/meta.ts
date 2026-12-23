import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'H17',
  slug: 'h17-lat-cat',
  title: 'Lát cắt nhỏ nhất và ứng dụng',
  level: 4,
  time: 'O(n² · m)',
  space: 'O(n + m)',
  prereq: ['H16'],
  problemFile: 'CHANDICH',
  examples: [
    { input: '6 9\n1 2 4\n1 3 7\n2 3 2\n2 4 3\n3 5 3\n4 6 6\n5 4 2\n5 6 4\n4 3 5\n', output: '6\n2 4 5\n' },
    { input: '6 7\n1 2 9\n1 3 9\n2 4 1\n3 4 2\n4 5 9\n4 6 9\n5 6 9\n', output: '3\n2 3 4\n' },
  ],
  maxTest: 'n = 500, m = 5000: nhiều lớp, tuyến dày giữa hai lớp liền kề, một ít tuyến ngược',
};

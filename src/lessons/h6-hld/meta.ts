import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'H6',
  slug: 'h6-hld',
  title: 'Phân rã nặng nhẹ (HLD)',
  level: 4,
  time: 'O(n + q log² n)',
  space: 'O(n)',
  prereq: ['H2', 'F15'],
  problemFile: 'TUANTRA',
  examples: [
    { input: '10 4\n3 8 1 5 2 7 4 6 9 2\n1 2\n1 3\n2 4\n2 5\n4 6\n4 7\n3 8\n8 9\n8 10\n2 6 9\n1 9 0\n2 6 9\n2 7 5\n', output: '9\n8\n8\n' },
    { input: '6 2\n4 -1 6 2 3 5\n1 2\n2 3\n3 4\n4 5\n5 6\n2 2 5\n2 6 1\n', output: '6\n6\n' },
  ],
  maxTest: 'n = q = 5·10^4, cây pha giữa nhị phân và đường ngắn (đường đi cắt qua nhiều chuỗi nhẹ)',
};

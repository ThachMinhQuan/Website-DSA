import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'D2',
  slug: 'd2-xep-phong',
  title: 'Phủ đoạn, xếp phòng ít nhất',
  level: 2,
  time: 'O(n \\log n)',
  space: 'O(n)',
  prereq: ['D1'],
  problemFile: 'XEPPHONG',
  examples: [
    { input: '6\n0 3\n1 4\n2 6\n3 5\n4 8\n6 9\n', output: '3\n' },
    { input: '3\n1 2\n2 3\n3 4\n', output: '1\n' },
  ],
  maxTest: 'n = 2·10^5',
};

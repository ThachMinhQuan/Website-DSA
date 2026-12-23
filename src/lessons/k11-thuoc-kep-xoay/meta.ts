import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'K11',
  slug: 'k11-thuoc-kep-xoay',
  title: 'Thước kẹp xoay',
  level: 4,
  time: 'O(n log n)',
  space: 'O(n)',
  prereq: ['K7'],
  problemFile: 'CAPTREO',
  examples: [
    { input: '8\n0 0\n4 -1\n7 2\n6 5\n2 6\n-1 3\n3 2\n4 3\n', output: '65\n' },
    { input: '4\n2 2\n2 2\n-1 -2\n5 6\n', output: '100\n' },
  ],
  maxTest: 'n = 10^5, toạ độ ±10^6; nửa số điểm gần một hình elip lớn (bao nhiều đỉnh)',
};

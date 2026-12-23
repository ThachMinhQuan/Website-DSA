import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'K4',
  slug: 'k4-khoang-cach-diem-doan',
  title: 'Khoảng cách từ điểm đến đường thẳng, đoạn thẳng',
  level: 2,
  time: 'O(1) mỗi truy vấn',
  space: 'O(1)',
  prereq: ['K1'],
  problemFile: 'PHATSONG',
  examples: [
    { input: '3\n2 3 0 0 4 0\n6 2 0 0 4 0\n1 4 0 0 3 1\n', output: 'TRONG 9 9\nNGOAI 4 8\nTRONG 121/10 121/10\n' },
    { input: '2\n-1 -1 0 0 3 3\n5 3 0 0 3 1\n', output: 'NGOAI 0 2\nNGOAI 8/5 8\n' },
  ],
  maxTest: 'q = 10^5, toạ độ ±10^4, cr² tới 6,4·10^17',
};

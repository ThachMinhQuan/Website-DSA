import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'K1',
  slug: 'k1-vecto',
  title: 'Điểm, vectơ, tích vô hướng, tích có hướng',
  level: 2,
  time: 'O(1) mỗi truy vấn',
  space: 'O(1)',
  prereq: [],
  problemFile: 'QUANSAT',
  examples: [
    { input: '3\n1 1 5 2 2 4\n0 0 3 0 -2 2\n0 0 2 1 -1 2\n', output: '7 11 NHON\n-6 6 TU\n0 5 VUONG\n' },
    { input: '1\n-1000000000 -1000000000 1000000000 1000000000 1000000000 -1000000000\n', output: '4000000000000000000 -4000000000000000000 NHON\n' },
  ],
  maxTest: 'q = 10^5, toạ độ ±10^9, có bộ làm tích chạm 8·10^18',
};

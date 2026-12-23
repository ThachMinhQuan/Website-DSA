import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'A1',
  slug: 'a1-do-phuc-tap',
  title: 'Độ phức tạp thuật toán, O lớn',
  level: 1,
  time: 'O(n^2)\\text{ cách thử mọi cặp, } O(n + V)\\text{ cách đếm}',
  space: 'O(V)\\text{ cho mảng đếm, } V = 10^6',
  prereq: [],
  problemFile: 'TONGCAP',
  examples: [
    { input: '6 7\n1 6 3 4 6 3\n', output: '4\n' },
    { input: '5 4\n2 2 2 2 2\n', output: '10\n' },
  ],
  maxTest: 'n = 200 000, mọi a_i ≤ 1 000',
};

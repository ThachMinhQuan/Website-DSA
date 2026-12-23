import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'A8',
  slug: 'a8-euclid-mo-rong',
  title: 'Euclid mở rộng, nghịch đảo modulo',
  level: 3,
  time: 'O(\\log \\min(a, m))',
  space: 'O(\\log \\min(a, m))\\text{ cho ngăn xếp đệ quy}',
  prereq: ['A7'],
  problemFile: 'NGHICHDAO',
  examples: [
    { input: '4\n3 11\n10 17\n6 9\n1000000006 1000000007\n', output: '4\n12\n-1\n1000000006\n' },
    { input: '2\n0 5\n25 7\n', output: '-1\n2\n' },
  ],
  maxTest: '200 000 truy vấn, a ≤ 10^9, m ≤ 10^9 + 7',
};

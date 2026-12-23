import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'B5',
  slug: 'b5-dem-phan-phoi-co-so',
  title: 'Đếm phân phối, sắp xếp theo cơ số',
  level: 1,
  time: 'O(k \\cdot (n + B))\\text{ với } k \\text{ lượt, cơ số } B',
  space: 'O(n + B)',
  prereq: ['B1', 'A2'],
  problemFile: 'COSO',
  examples: [
    { input: '8\n170 45 75 90 802 24 2 66\n', output: '2 24 45 66 75 90 170 802\n' },
    { input: '6\n999999999 0 1000 999 1000000 1\n', output: '0 1 999 1000 1000000 999999999\n' },
  ],
  maxTest: 'n = 200 000 số ngẫu nhiên dưới 10^9',
};

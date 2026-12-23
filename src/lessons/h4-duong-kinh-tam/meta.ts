import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'H4',
  slug: 'h4-duong-kinh-tam',
  title: 'Đường kính, tâm, trọng tâm của cây',
  level: 3,
  time: 'O(n)',
  space: 'O(n)',
  prereq: ['G3', 'E15'],
  problemFile: 'XAYTRAM',
  examples: [
    { input: '9\n1 2\n2 3\n3 4\n2 5\n5 6\n6 7\n1 8\n8 9\n', output: '6\n2\n2\n' },
    { input: '12\n1 2\n2 3\n3 4\n4 5\n5 6\n1 7\n1 8\n1 9\n1 10\n1 11\n1 12\n', output: '6\n3\n1\n' },
  ],
  maxTest: 'n = 10^5, cây dài pha nhánh (đường kính lớn)',
};

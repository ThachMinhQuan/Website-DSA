import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'I3',
  slug: 'i3-bam-xau',
  title: 'Băm xâu',
  level: 2,
  time: 'O(n + q)',
  space: 'O(n)',
  prereq: ['I2'],
  problemFile: 'SOSANH',
  examples: [
    { input: 'abcabcab\n4\n1 3 4 6\n2 4 5 8\n2 3 4 5\n3 5 6 8\n', output: 'YES\nNO\nNO\nYES\n' },
    { input: 'zz\n1\n1 1 2 2\n', output: 'YES\n' },
  ],
  maxTest: 'n = 10^5, q = 5·10^4, xâu gần tuần hoàn trên {a, b}, đoạn dài ngẫu nhiên',
};

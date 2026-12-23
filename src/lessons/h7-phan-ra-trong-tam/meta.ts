import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'H7',
  slug: 'h7-phan-ra-trong-tam',
  title: 'Phân rã trọng tâm',
  level: 4,
  time: 'O(n log n)',
  space: 'O(n)',
  prereq: ['H4', 'C10'],
  problemFile: 'CAPDEN',
  examples: [
    { input: '9 3\n1 2\n2 3\n3 4\n2 5\n5 6\n1 7\n7 8\n7 9\n', output: '8\n' },
    { input: '12 4\n1 2\n2 3\n3 4\n4 5\n5 6\n6 7\n7 8\n8 9\n9 10\n10 11\n11 12\n', output: '8\n' },
  ],
  maxTest: 'n = 5·10^4, cây gần như đường thẳng (phân rã đủ log n tầng), K = 300',
};

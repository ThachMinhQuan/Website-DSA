import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'A4',
  slug: 'a4-sang-eratosthenes',
  title: 'Sàng Eratosthenes',
  level: 1,
  time: 'O(n \\log \\log n)\\text{ để sàng, } O(1)\\text{ mỗi truy vấn}',
  space: 'O(n)',
  prereq: ['A3'],
  problemFile: 'SANG',
  examples: [
    { input: '30 4\n10 30 1 2\n', output: '4\n10\n0\n1\n' },
    { input: '100 2\n100 97\n', output: '25\n25\n' },
  ],
  maxTest: 'n = 5 000 000, q = 100 000',
};

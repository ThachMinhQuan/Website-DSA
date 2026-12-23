import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'A14',
  slug: 'a14-bao-ham-loai-tru',
  title: 'Nguyên lý bao hàm loại trừ',
  level: 2,
  time: 'O(2^k \\cdot k \\log V)',
  space: 'O(k)',
  prereq: ['A7', 'A12'],
  problemFile: 'BAOHAM',
  examples: [
    { input: '100 3\n2 3 5\n', output: '74\n' },
    { input: '30 3\n6 10 15\n', output: '8\n' },
    { input: '1000000000000000000 2\n1000000000000000000 999999999999999999\n', output: '2\n' },
  ],
  maxTest: 'N = 10^18, k = 15 số nguyên tố đầu tiên',
};

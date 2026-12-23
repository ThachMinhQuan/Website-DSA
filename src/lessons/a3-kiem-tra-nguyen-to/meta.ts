import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'A3',
  slug: 'a3-kiem-tra-nguyen-to',
  title: 'Kiểm tra số nguyên tố đến căn n',
  level: 1,
  time: 'O(\\sqrt n)\\text{ mỗi số}',
  space: 'O(1)',
  prereq: ['A1'],
  problemFile: 'NGUYENTO',
  examples: [
    { input: '4\n2\n91\n97\n1000000000000\n', output: 'YES\nNO 7\nYES\nNO 2\n' },
    { input: '2\n49\n999999999989\n', output: 'NO 7\nYES\n' },
  ],
  maxTest: 'q = 10 số nguyên tố gần 10^12',
};

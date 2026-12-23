import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'A10',
  slug: 'a10-ham-phi-so-uoc',
  title: 'Hàm phi Euler, số ước, tổng ước',
  level: 2,
  time: 'O(\\sqrt n)\\text{ để phân tích, } O(\\log n)\\text{ để áp công thức}',
  space: 'O(\\log n)',
  prereq: ['A3', 'A6'],
  problemFile: 'SOUOC',
  examples: [
    { input: '3\n12\n1\n97\n', output: '4 6 28\n1 1 1\n96 2 98\n' },
    { input: '2\n720720\n1000000000000\n', output: '138240 240 3249792\n400000000000 169 2499694822171\n' },
  ],
  maxTest: 'q = 10 số nguyên tố lớn nhất không vượt 10^12',
};

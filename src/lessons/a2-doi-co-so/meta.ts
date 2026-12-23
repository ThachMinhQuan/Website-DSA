import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'A2',
  slug: 'a2-doi-co-so',
  title: 'Đổi cơ số',
  level: 1,
  time: 'O(\\log_{b} x)\\text{ mỗi lần đổi}',
  space: 'O(\\log_{b} x)',
  prereq: ['A1'],
  problemFile: 'DOICOSO',
  examples: [
    { input: '3\n13 10 2\nFF 16 10\n1101 2 16\n', output: '1101\n255\nD\n' },
    { input: '2\n0 7 3\nZZ 36 8\n', output: '0\n2417\n' },
  ],
  maxTest: 'q = 100 000, mỗi số khoảng 10^18, đổi sang cơ số 2 hoặc 3',
};

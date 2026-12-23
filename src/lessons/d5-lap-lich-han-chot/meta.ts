import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'D5',
  slug: 'd5-lap-lich-han-chot',
  title: 'Lập lịch có hạn chót dùng heap',
  level: 2,
  time: 'O(n \\log n)',
  space: 'O(n)',
  prereq: ['D1', 'D2'],
  problemFile: 'HANCHOT',
  examples: [
    { input: '6\n2 50\n1 10\n2 15\n1 20\n3 30\n3 25\n', output: '105\n' },
    { input: '4\n1 5\n1 9\n1 3\n1 7\n', output: '9\n' },
  ],
  maxTest: 'n = 2·10^5',
};

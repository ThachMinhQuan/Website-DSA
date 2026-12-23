import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'E7',
  slug: 'e7-cai-tui-01',
  title: 'Cái túi 0/1, giảm về một chiều',
  level: 2,
  time: 'O(n \\cdot W)',
  space: 'O(n \\cdot W)\\text{ có truy vết, } O(W)\\text{ chỉ tính giá trị}',
  prereq: ['E1', 'E2'],
  problemFile: 'TUI',
  examples: [
    { input: '4 7\n1 1\n3 4\n4 5\n5 7\n', output: '9\n2 2 3\n' },
    { input: '2 1\n2 5\n3 7\n', output: '0\n0\n' },
  ],
  needsChecker: true,
  maxTest: 'n = 100, W = 100 000',
};

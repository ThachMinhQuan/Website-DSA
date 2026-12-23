import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'C9',
  slug: 'c9-nhanh-can',
  title: 'Nhánh cận: người du lịch, cái túi',
  level: 2,
  time: 'O(n \\cdot (n-1)!) \\text{ xấu nhất, thực tế nhỏ hơn nhiều}',
  space: 'O(n)',
  prereq: ['C4', 'C6'],
  problemFile: 'TSP',
  examples: [
    { input: '5\n0 3 9 7 4\n6 0 2 8 5\n4 7 0 3 9\n8 5 6 0 2\n3 9 7 4 0\n', output: '13\n' },
    { input: '3\n0 4 1\n2 0 6\n5 3 0\n', output: '6\n' },
  ],
  maxTest: 'n = 12, chi phí đối kháng với cận',
};

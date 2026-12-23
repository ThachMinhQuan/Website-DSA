import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'F7',
  slug: 'f7-duyet-cay-nhi-phan',
  title: 'Cây nhị phân và các phép duyệt',
  level: 1,
  time: 'O(n)',
  space: 'O(n)',
  prereq: ['C1', 'F4'],
  problemFile: 'DUYETCAY',
  examples: [
    { input: '6\n2 3\n4 0\n5 6\n0 0\n0 0\n0 0\n', output: '1 2 4 3 5 6\n4 2 1 5 3 6\n4 2 5 6 3 1\n1 2 3 4 5 6\n' },
    { input: '1\n0 0\n', output: '1\n1\n1\n1\n' },
  ],
  maxTest: 'n = 10^4, có nhánh sâu 5000',
};

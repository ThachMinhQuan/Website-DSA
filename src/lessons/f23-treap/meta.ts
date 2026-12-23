import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'F23',
  slug: 'f23-treap',
  title: 'Treap',
  level: 4,
  time: 'O(q log q) kỳ vọng',
  space: 'O(q)',
  prereq: ['F8', 'F6'],
  problemFile: 'XEPHANG',
  examples: [
    { input: '9\n1 50\n1 20\n1 80\n1 35\n3 2\n2 20\n3 2\n1 35\n3 3\n', output: '35\n50\n50\n' },
    { input: '6\n1 5\n1 5\n1 5\n2 5\n3 2\n3 3\n', output: '5\n-1\n' },
  ],
  maxTest: 'q = 5·10^4, điểm tới 10^9, thêm/xoá/hỏi trộn ngẫu nhiên',
};

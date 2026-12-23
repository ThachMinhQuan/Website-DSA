import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'C5',
  slug: 'c5-to-hop-chinh-hop',
  title: 'Sinh tổ hợp, chỉnh hợp, có lặp và không lặp',
  level: 1,
  time: 'O(k \\cdot \\text{số cấu hình})',
  space: 'O(k)',
  prereq: ['C3', 'C4'],
  problemFile: 'TOHOP',
  examples: [
    { input: '4 2 1\n', output: '6\n1 2\n1 3\n1 4\n2 3\n2 4\n3 4\n' },
    { input: '3 2 3\n', output: '6\n1 2\n1 3\n2 1\n2 3\n3 1\n3 2\n' },
  ],
  maxTest: 'n = 10, k = 5, chỉnh hợp lặp (100 000 cấu hình)',
};

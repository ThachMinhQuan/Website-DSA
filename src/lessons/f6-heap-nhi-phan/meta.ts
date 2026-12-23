import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'F6',
  slug: 'f6-heap-nhi-phan',
  title: 'Heap nhị phân, hàng đợi ưu tiên',
  level: 1,
  time: 'O(q \\log q)',
  space: 'O(q)',
  prereq: ['F1'],
  problemFile: 'UUTIEN',
  examples: [
    { input: '8\n1 5\n1 3\n1 8\n3\n2\n1 1\n2\n2\n', output: '3\n3\n1\n5\n1\n' },
    { input: '4\n2\n1 4\n2\n3\n', output: 'EMPTY\n4\nEMPTY\n0\n' },
  ],
  maxTest: 'q = 10^5',
};

import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'H13',
  slug: 'h13-kuhn',
  title: 'Ghép cặp hai phía: thuật toán Kuhn',
  level: 3,
  time: 'O(n · m)',
  space: 'O(n + k + m)',
  prereq: ['G2', 'G6'],
  problemFile: 'GHEPVIEC',
  examples: [
    { input: '4 4 7\n1 1\n1 2\n2 1\n3 2\n3 3\n4 3\n4 4\n', output: '4\n2 1 3 4\n' },
    { input: '4 2 5\n1 1\n2 1\n3 1\n3 2\n4 2\n', output: '2\n1 0 2 0\n' },
  ],
  maxTest: 'n = k = 1000, m = 5000: mỗi lượt phải dò hết một chuỗi dài rồi quay lui',
};

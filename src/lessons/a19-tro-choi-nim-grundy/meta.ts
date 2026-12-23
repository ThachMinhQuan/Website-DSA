import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'A19',
  slug: 'a19-tro-choi-nim-grundy',
  title: 'Trò chơi thắng thua, Nim, Sprague-Grundy',
  level: 3,
  time: 'O(A \\cdot k + \\textstyle\\sum m)',
  space: 'O(A)',
  prereq: ['A12'],
  problemFile: 'BOCSOI',
  examples: [
    { input: '0\n3\n3 1 4 5\n2 3 5\n1 0\n', output: 'BINH 0\nAN 6\nBINH 0\n' },
    { input: '3 1 3 4\n3\n2 2 5\n2 4 5\n2 1 3\n', output: 'AN 3\nAN 1\nBINH 0\n' },
  ],
  maxTest: 'k = 10, 1000 ván, mỗi ván 200 đống tới 10^5 viên',
};

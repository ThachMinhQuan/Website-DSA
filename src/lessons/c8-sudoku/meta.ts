import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'C8',
  slug: 'c8-sudoku',
  title: 'Giải Sudoku bằng quay lui',
  level: 2,
  time: 'O(n^2) \\text{ mỗi nút}, \\text{ số nút hàm mũ (xấu nhất)}',
  space: 'O(n^2)',
  prereq: ['C6', 'C7'],
  problemFile: 'SUDOKU',
  examples: [
    { input: '4\n1 0 0 0\n0 0 3 0\n0 4 0 0\n0 0 0 2\n', output: '1 3 2 4\n4 2 3 1\n2 4 1 3\n3 1 4 2\n' },
    { input: '4\n0 2 3 0\n0 1 0 0\n4 0 0 0\n0 0 0 0\n', output: '-1\n' },
  ],
  maxTest: '9 × 9 tối giản, 24 ô cho sẵn, nghiệm duy nhất',
};

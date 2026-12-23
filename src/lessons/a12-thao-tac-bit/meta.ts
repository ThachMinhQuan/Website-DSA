import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'A12',
  slug: 'a12-thao-tac-bit',
  title: 'Thao tác bit',
  level: 1,
  time: 'O(1)\\text{ mỗi phép, } O(\\text{số bit 1})\\text{ khi đếm bit}',
  space: 'O(1)',
  prereq: ['A2'],
  problemFile: 'BIT',
  examples: [
    { input: '6\nand 12 10\nor 12 10\nxor 12 10\nshl 3 4\nshr 100 2\ncnt 255\n', output: '8\n14\n6\n48\n25\n8\n' },
    { input: '5\nlow 40\nget 5 1\nset 5 1\nclr 7 0\nflip 1152921504606846975 59\n', output: '8\n0\n7\n6\n576460752303423487\n' },
  ],
  maxTest: 'q = 200 000 phép ngẫu nhiên trên số 60 bit',
};

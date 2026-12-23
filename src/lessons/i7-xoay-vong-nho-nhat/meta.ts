import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'I7',
  slug: 'i7-xoay-vong-nho-nhat',
  title: 'Hoán vị vòng nhỏ nhất',
  level: 3,
  time: 'O(n)',
  space: 'O(n)',
  prereq: ['I2'],
  problemFile: 'VONGHAT',
  examples: [
    { input: 'cabcab\n', output: '2\nabcabc\n' },
    { input: 'baabaaab\n', output: '5\naaabbaab\n' },
  ],
  maxTest: 'n = 2·10^5, khối a^499 b lặp lại với một chỗ sửa: các lần so dài trước khi lệch',
};

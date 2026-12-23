import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'I2',
  slug: 'i2-tim-xau-truc-tiep',
  title: 'Tìm xâu con trực tiếp',
  level: 1,
  time: 'O(n · m)',
  space: 'O(n + m)',
  prereq: ['I1'],
  problemFile: 'TIMMAU',
  examples: [
    { input: 'GATATATCGATA\nATA\n', output: '3\n2 4 10\n' },
    { input: 'ACGTTGCA\nGA\n', output: '0\n' },
  ],
  maxTest: 'T = A…A (10^4 ký tự), P = A…AC (100 ký tự): gần 10^6 phép so sánh',
};

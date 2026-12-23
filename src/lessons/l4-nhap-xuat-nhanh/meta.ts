import type { LessonMeta } from '../types';

export const meta: LessonMeta = {
  code: 'L4',
  slug: 'l4-nhap-xuat-nhanh',
  title: 'Nhập xuất nhanh, tệp INP và OUT, lỗi hay mất điểm',
  level: 1,
  time: 'O(độ dài dữ liệu)',
  space: 'O(1)',
  prereq: ['L1'],
  problemFile: 'DOCNHANH',
  examples: [
    { input: '5\n12 -7 305 0 -48\n', output: '262\n305\n' },
    { input: '3\r\n-1\r\n-1\r\n-5\r\n', output: '-7\n-1\n' },
  ],
  maxTest: 'n = 2·10^5 số trong [−10^9, 10^9], khoảng 2 MB dữ liệu',
};

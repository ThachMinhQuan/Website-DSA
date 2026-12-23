import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreB16, type B16Input, type B16State } from './trace';
import { B16View } from './View';

export const lineNotes: Record<string, string> = {
  'sap-xep': 'Truy vấn cùng khối của l xếp cạnh nhau, trong khối xếp theo r: r chỉ chạy một chiều trong mỗi khối, l chỉ dao động trong một khối.',
  'mo-phai': 'Mở rộng sang phải: thêm a[curR + 1]. Đếm của giá trị tăng từ 0 lên 1 thì có thêm một giá trị khác nhau.',
  'mo-trai': 'Mở rộng sang trái: thêm a[curL − 1].',
  'co-phai': 'Thu hẹp bên phải: bỏ a[curR]. Đếm về 0 thì bớt một giá trị khác nhau.',
  'co-trai': 'Thu hẹp bên trái: bỏ a[curL].',
  ghi: 'Cửa sổ đúng bằng [l, r]: ghi đáp án vào vị trí gốc của truy vấn.',
  'in-kq': 'In theo thứ tự đề. Tổng số bước O((n + q)√n).',
};

export const sim: SimDef<B16Input, B16State, undefined> = {
  ...coreB16,
  lessonCode: 'B16',
  View: B16View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};

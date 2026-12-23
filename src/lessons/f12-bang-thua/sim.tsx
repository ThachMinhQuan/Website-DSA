import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreF12, type F12Input, type F12State } from './trace';
import { F12View } from './View';

export const lineNotes: Record<string, string> = {
  xay: 'Khối dài 2^j là hai khối dài 2^(j-1) đặt liền nhau: min của nó là min hai ô tầng dưới.',
  'lay-k': 'k lớn nhất để 2^k ≤ độ dài đoạn; hai khối 2^k đặt ở hai đầu luôn phủ kín đoạn.',
  hoi: 'Hai khối có thể chồng lên nhau, nhưng min của phần chồng tính hai lần vẫn không đổi kết quả.',
};

export const sim: SimDef<F12Input, F12State, undefined> = {
  ...coreF12,
  lessonCode: 'F12',
  View: F12View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};

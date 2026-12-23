import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreA8, type A8Input, type A8State } from './trace';
import { A8View } from './View';

export const lineNotes: Record<string, string> = {
  dung: 'Điểm dừng: a·1 + 0·0 = a = gcd(a, 0).',
  goi: 'Giống Euclid thường: chuyển sang (b, a mod b). Tầng dưới trả về x1, y1 với b·x1 + (a mod b)·y1 = g.',
  'gan-x': 'Thay a mod b = a − (a/b)·b vào đẳng thức của tầng dưới rồi gom theo a và b: hệ số của a là y1.',
  'gan-y': 'Hệ số của b là x1 − (a/b)·y1. Phép chia ở đây là chia nguyên.',
  'tra-ve': 'g không đổi qua các tầng, giống Euclid thường.',
  'inv-goi': 'a·x + m·y = g; lấy modulo m hai vế được a·x ≡ g (mod m).',
  'inv-kiem': 'Nghịch đảo tồn tại khi và chỉ khi gcd(a, m) = 1.',
  'inv-chuan': 'x có thể âm. Trong C++, x % m mang dấu của x nên phải cộng m rồi lấy modulo lần nữa; Python x % m đã không âm.',
};

export const sim: SimDef<A8Input, A8State, undefined> = {
  ...coreA8,
  lessonCode: 'A8',
  View: A8View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};

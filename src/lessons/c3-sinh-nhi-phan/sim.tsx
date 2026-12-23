import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreC3, type C3Input, type C3State } from './trace';
import { C3View } from './View';

export const lineNotes: Record<string, string> = {
  'in-day': 'Đã chọn đủ n bit: đây là một lá của cây lựa chọn, in dãy.',
  'chon-0': 'Thử bit 0 trước rồi mới tới 1: dãy được in theo thứ tự từ điển.',
  cat: 'Ràng buộc kiểm tra ngay khi chọn, không đợi sinh xong cả dãy: cả cây con bị bỏ.',
  'chon-1': 'Ghi đè cur[pos] = 1. Không cần "xóa" bit cũ vì lần thử sau sẽ ghi đè lại.',
  'in-kq': 'Số dãy không có "11" độ dài n bằng F(n + 2): 2, 3, 5, 8, 13, …',
};

export const sim: SimDef<C3Input, C3State, undefined> = {
  ...coreC3,
  lessonCode: 'C3',
  View: C3View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};

import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreC5, type C5Input, type C5State } from './trace';
import { C5View } from './View';

export const lineNotes: Record<string, string> = {
  'in-day': 'Đủ k phần tử: in cấu hình.',
  'bat-dau': 'Khoảng thử [from, to] quyết định loại cấu hình. Tổ hợp: bắt đầu sau phần tử trước, nên mỗi tập chỉ được viết một lần (tăng dần). Cận trên n − (k − pos − 1) cắt các nhánh không đủ chỗ.',
  'bo-qua': 'Chỉnh hợp không lặp: số đã dùng thì bỏ qua.',
  chon: 'Đặt a[pos] = v, đánh dấu đã dùng, rồi đi sâu.',
  'tra-lai': 'Quay lui: bỏ đánh dấu để v dùng được ở nhánh khác.',
  'in-kq': 'C(n,k), C(n+k−1,k), n!/(n−k)!, n^k cấu hình tương ứng với t = 1, 2, 3, 4.',
};

export const sim: SimDef<C5Input, C5State, undefined> = {
  ...coreC5,
  lessonCode: 'C5',
  View: C5View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};

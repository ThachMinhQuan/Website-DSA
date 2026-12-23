import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreL5, type L5Input, type L5State } from './trace';
import { L5View } from './View';

export const lineNotes: Record<string, string> = {
  'nhan-doi': 'Mỗi món mới cho mỗi tổng cũ hai lựa chọn: không lấy (giữ s) hoặc lấy (s + a_i). Danh sách gấp đôi: sau n món có 2^(n−1) tổng.',
  chon: 'Nhóm A nặng s thì chênh lệch là |tổng − 2s|. Lấy nhỏ nhất trong mọi s.',
  'sap-xep': 'Tham lam: xét món nặng trước, vì món nặng khó "bù" nhất về sau.',
  tham: 'Bỏ vào nhóm đang nhẹ hơn. Mỗi bước O(1), cả thuật toán O(n log n) nhưng không bảo đảm tối ưu.',
  in: 'In kết quả chính xác và kết quả tham lam để so.',
};

export const sim: SimDef<L5Input, L5State, undefined> = {
  ...coreL5,
  lessonCode: 'L5',
  View: L5View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};

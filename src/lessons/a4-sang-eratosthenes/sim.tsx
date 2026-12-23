import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreA4, type A4Input, type A4State } from './trace';
import { A4View } from './View';

export const lineNotes: Record<string, string> = {
  'khoi-tao': 'Ban đầu coi mọi số là "có thể nguyên tố". C++ dùng vector<char> thay vector<bool>: tốn bộ nhớ gấp 8 nhưng truy cập nhanh hơn.',
  'vong-i': 'Chỉ cần i đến √n: mọi hợp số ≤ n có ước nguyên tố ≤ √n. Ép (long long) để i * i không tràn khi n gần 2·10^9.',
  'la-nt': 'i chưa bị gạch khi đến lượt nghĩa là không số nguyên tố nhỏ hơn nào chia hết i: i nguyên tố.',
  'vong-j': 'Bắt đầu từ i·i: các bội i·k với k < i đã bị gạch bởi ước nguyên tố của k. Python làm cả vòng này bằng một lệnh gán lát cắt.',
  gach: 'Gạch bội của i. Một số có thể bị gạch nhiều lần (12 bị gạch bởi 2 và 3), nhưng tổng số lần gạch chỉ khoảng n log log n.',
  dem: 'Mảng cộng dồn: cnt[x] = số số nguyên tố ≤ x. Tính một lần O(n).',
  'tra-loi': 'Mỗi truy vấn O(1).',
};

export const sim: SimDef<A4Input, A4State, undefined> = {
  ...coreA4,
  lessonCode: 'A4',
  View: A4View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};

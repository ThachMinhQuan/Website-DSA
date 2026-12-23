import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreA12, type A12Input, type A12State } from './trace';
import { A12View } from './View';

export const lineNotes: Record<string, string> = {
  'cnt-vong': 'Lặp đúng bằng số bit 1, không phải 64 lần.',
  'cnt-xoa': 'x − 1 đảo bit 1 thấp nhất và các bit 0 bên phải nó; AND với x tắt bit 1 đó. Trong C++ có sẵn __builtin_popcountll(x).',
  low: '−a là bù hai: ~a + 1. a & −a giữ lại đúng bit 1 thấp nhất. Dùng nhiều trong cây Fenwick (bài F13).',
  and: 'AND: bit kết quả là 1 khi cả hai bit là 1. Dùng để lấy giao của hai tập, hoặc giữ một số bit (mặt nạ).',
  or: 'OR: 1 khi có ít nhất một bit 1. Hợp của hai tập.',
  xor: 'XOR: 1 khi hai bit khác nhau. x ^ x = 0, x ^ 0 = x. Không phải lũy thừa.',
  shl: 'a << k = a · 2^k. Trong C++ phải đảm bảo kết quả không tràn 63 bit.',
  shr: 'a >> k = ⌊a / 2^k⌋ với a không âm.',
  get: 'Dời bit k về vị trí 0 rồi lấy bit thấp nhất. Dấu ngoặc cần thiết: & có độ ưu tiên thấp hơn ==.',
  set: '1LL << k chứ không phải 1 << k: 1 là int 32 bit, dịch 40 bit là hành vi không xác định.',
  clr: '~(1LL << k) có 0 duy nhất ở bit k, 1 ở mọi chỗ khác.',
  flip: 'XOR với 1 đảo bit, XOR với 0 giữ nguyên.',
  'in-kq': 'Mỗi phép chỉ tốn O(1) (trừ đếm bit).',
};

export const sim: SimDef<A12Input, A12State, undefined> = {
  ...coreA12,
  lessonCode: 'A12',
  View: A12View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};

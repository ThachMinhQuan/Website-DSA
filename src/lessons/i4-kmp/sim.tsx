import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreI4, type I4Input, type I4State } from './trace';
import { I4View } from './View';

export const lineNotes: Record<string, string> = {
  'pi-lui': 'Biên dài k không nối thêm được P[i]. Biên dài tiếp theo nhỏ hơn của P[0..i−1] chính là biên của tiền tố dài k, tức π[k − 1].',
  pi: 'Nếu P[i] = P[k] thì biên dài thêm 1. Ngược lại k đã về 0 và P[i] ≠ P[0]: π[i] = 0.',
  lui: 'Lệch sau khi khớp j ký tự: không lùi i, chỉ giảm j về π[j − 1]. Tương đương đẩy mẫu sang phải j − π[j − 1] ô mà không bỏ sót lần xuất hiện nào.',
  khop: 'T[i] = P[j]: thêm một ký tự khớp. Nếu j = 0 mà vẫn lệch thì bỏ qua T[i].',
  'tim-thay': 'j = m: P kết thúc ở i, bắt đầu ở i − m + 1 (đánh số từ 1 là i − m + 2). Đặt j = π[m − 1] để tìm tiếp, kể cả lần chồng nhau.',
  in: 'In π của P, số lần xuất hiện, rồi các vị trí (tăng dần sẵn vì i tăng dần).',
};

export const sim: SimDef<I4Input, I4State, undefined> = {
  ...coreI4,
  lessonCode: 'I4',
  View: I4View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};

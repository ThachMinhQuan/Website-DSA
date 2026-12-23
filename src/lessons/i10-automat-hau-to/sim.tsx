import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreI10, type I10Input, type I10State } from './trace';
import { I10View } from './View';

export const lineNotes: Record<string, string> = {
  tao: 'Trạng thái mới cho cả xâu đã đọc: len = len(last) + 1, số lần kết thúc ban đầu là 1 (vị trí vừa thêm).',
  noi: 'Đi dọc chuỗi link từ last: mọi hậu tố chưa có cạnh theo ký tự mới thì nối tới trạng thái mới.',
  'lien-ket': 'Gặp p đã có cạnh tới q với len(q) = len(p) + 1: mọi xâu của q đều là hậu tố của xâu mới, link(cur) = q.',
  tach: 'len(q) > len(p) + 1: chỉ phần ngắn của q có thêm vị trí kết thúc mới. Tách bản sao giữ phần ngắn (len(p) + 1, chép cạnh của q), chuyển các cạnh dẫn tới phần ngắn sang bản sao.',
  dem: 'Theo len giảm dần: số lần kết thúc của một trạng thái cộng vào link của nó (hậu tố kết thúc ở mọi nơi xâu dài hơn kết thúc).',
  tra: 'Đi cạnh theo từng ký tự của truy vấn từ gốc; hết cạnh thì truy vấn không phải xâu con.',
  in: 'In số trạng thái, số xâu con khác nhau Σ(len − len(link)), rồi các kết quả truy vấn.',
};

export const sim: SimDef<I10Input, I10State, undefined> = {
  ...coreI10,
  lessonCode: 'I10',
  View: I10View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};

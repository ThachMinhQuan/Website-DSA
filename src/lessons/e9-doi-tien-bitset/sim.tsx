import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreE9, type E9Input, type E9State } from './trace';
import { E9View } from './View';

export const lineNotes: Record<string, string> = {
  dem: 'Thêm mệnh giá x: mỗi cách trả j − x (đã có thể chứa x) nối thêm một tờ x. Mệnh giá ở vòng ngoài nên mọi cách đều dùng các mệnh giá theo đúng thứ tự xét, không đếm hoán vị.',
  dich: 'Dịch trái x bit rồi OR: tổng t đã có thì t + x cũng có. Phép dịch dùng bản cũ của can, nên mỗi tờ chỉ cộng một lần. Một phép này xử lý 64 tổng cùng lúc.',
  'in-kq': 'cnt[S] là số cách trả S; số bit bật trừ bit 0 là số tổng dương trả được.',
};

export const sim: SimDef<E9Input, E9State, undefined> = {
  ...coreE9,
  lessonCode: 'E9',
  View: E9View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};

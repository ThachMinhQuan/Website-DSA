import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreA9, type A9Input, type A9State } from './trace';
import { A9View } from './View';

export const lineNotes: Record<string, string> = {
  'khoi-tao': 'Viết 1 % m thay cho 1 để đúng cả khi m = 1 và b = 0.',
  'rut-gon': 'a có thể tới 10^18; rút gọn trước để a < m. Khi đó a * a < m² ≈ 10^18, vẫn vừa long long với m ≤ 10^9 + 7.',
  vong: 'Mỗi vòng xử lý một bit của b: tổng ⌊log₂ b⌋ + 1 vòng.',
  bit: 'b & 1 là bit thấp nhất của b hiện tại, cũng là bit thứ k của số mũ ban đầu.',
  nhan: 'Bit bằng 1 thì a^(2^k) là một thừa số của kết quả.',
  'binh-phuong': 'Từ a^(2^k) sang a^(2^(k+1)) chỉ cần bình phương. Đây là chỗ tiết kiệm so với nhân từng lần.',
  dich: 'b >>= 1 tương đương b = b / 2: bỏ bit vừa xét.',
  'tra-ve': 'res là tích các a^(2^k) ứng với các bit 1 của b.',
};

export const sim: SimDef<A9Input, A9State, undefined> = {
  ...coreA9,
  lessonCode: 'A9',
  View: A9View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};

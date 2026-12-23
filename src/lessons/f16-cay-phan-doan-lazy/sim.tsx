import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreF16, type F16Input, type F16State } from './trace';
import { F16View } from './View';

export const lineNotes: Record<string, string> = {
  dung: 'Dựng như cây phân đoạn thường (F15); mọi nút chưa nợ.',
  'up-ngoai': 'Đoạn của nút không giao đoạn cập nhật: không có gì để làm.',
  'up-phu': 'Nút nằm trọn trong đoạn cập nhật: sửa tổng của nút và ghi nợ, dừng ngay. Đây là chỗ tiết kiệm.',
  day: 'Trước khi đi xuống, nút trả nợ cho hai con (sửa tổng và chuyển nợ), rồi xoá nợ của mình.',
  'up-gop': 'Một phần đoạn nằm ở mỗi con: sau khi sửa hai con, tính lại tổng của nút.',
  'q-ngoai': 'Không giao đoạn hỏi: góp 0.',
  'q-phu': 'Nằm trọn trong đoạn hỏi: tổng của nút đã đúng (nợ của chính nút đã được cộng vào tổng).',
  'q-gop': 'Trả nợ rồi hỏi hai con, cộng hai kết quả.',
  hoi: 'In tổng đoạn.',
};

export const sim: SimDef<F16Input, F16State, undefined> = {
  ...coreF16,
  lessonCode: 'F16',
  View: F16View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};

import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreH13, type H13Input, type H13State } from './trace';
import { H13View } from './View';

export const lineNotes: Record<string, string> = {
  thu: 'Bắt đầu lượt của một bạn chưa có việc; mọi việc được xem là chưa xét trong lượt này (dấu seen = root).',
  xet: 'Mỗi việc chỉ xét một lần trong một lượt: đã xét mà thất bại thì xét lại cũng thất bại.',
  'tu-do': 'Gặp việc trống: có đường tăng luân phiên từ root tới việc này.',
  dao: 'Đảo đường: mỗi bạn trên ngăn xếp nhận việc mới, việc cũ của bạn đó chuyển cho bạn đứng dưới. Số cặp tăng 1.',
  doi: 'Việc đang có người: đẩy người đó vào ngăn xếp, bắt người đó đi tìm việc khác.',
  'that-bai': 'Bạn này hết việc để thử: quay lui. Nếu là root thì lượt này không ghép được.',
  in: 'In số cặp và việc của từng bạn (0 nếu không có).',
};

export const sim: SimDef<H13Input, H13State, undefined> = {
  ...coreH13,
  lessonCode: 'H13',
  View: H13View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};

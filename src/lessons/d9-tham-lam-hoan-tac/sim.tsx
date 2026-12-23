import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreD9, type D9Input, type D9State } from './trace';
import { D9View } from './View';

export const lineNotes: Record<string, string> = {
  ban: 'Có vé rẻ hơn giá hôm nay: lời ngay p − đỉnh. Đỉnh có thể là vé mua (giao dịch mới) hoặc vé hoàn tác (dời ngày bán cũ sang hôm nay).',
  'hoan-tac': 'Vé hoàn tác giá p: nếu sau này bán được giá q > p, lấy vé này lời thêm q − p, đúng bằng lợi của việc dời ngày bán từ hôm nay sang ngày đó.',
  mua: 'Mọi ngày đều có thể là ngày mua cho một lần bán sau.',
  'in-kq': 'Tổng các khoản lời đã cộng là lợi nhuận lớn nhất.',
};

export const sim: SimDef<D9Input, D9State, undefined> = {
  ...coreD9,
  lessonCode: 'D9',
  View: D9View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};

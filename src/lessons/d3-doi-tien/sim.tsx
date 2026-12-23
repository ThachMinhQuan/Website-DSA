import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreD3, type D3Input, type D3State } from './trace';
import { D3View } from './View';

export const lineNotes: Record<string, string> = {
  'tham-lam': 'Lấy nhiều đồng lớn nhất nhất có thể, phần dư chuyển cho đồng nhỏ hơn. Nhanh nhưng không phải lúc nào cũng ít đồng nhất.',
  qhd: 'Đồng cuối cùng là c thì phần trước đó là v − c, đã tính tối ưu: dp[v] = min(dp[v − c] + 1).',
  'in-kq': 'In cả hai để so sánh: dòng 1 là tham lam (−1 nếu bế tắc), dòng 2 là kết quả đúng.',
};

export const sim: SimDef<D3Input, D3State, undefined> = {
  ...coreD3,
  lessonCode: 'D3',
  View: D3View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};

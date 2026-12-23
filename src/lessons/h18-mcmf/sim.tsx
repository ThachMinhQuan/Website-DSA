import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreH18, type H18Input, type H18State } from './trace';
import { H18View } from './View';

export const lineNotes: Record<string, string> = {
  spfa: 'Mỗi lượt: SPFA (Bellman-Ford dùng hàng đợi) từ kho 1 trên đồ thị dư, vì cạnh ngược có cước âm.',
  noi: 'Nới: đi qua cạnh còn chở được mà rẻ hơn thì cập nhật dist[v], nhớ cạnh pe[v] và đưa v vào hàng đợi.',
  het: 'Kho n không còn tới được: không chở thêm được nữa.',
  'nut-chai': 'Lượng chở thêm = min(cạnh hẹp nhất trên đường, phần K còn thiếu).',
  day: 'Cạnh xuôi bớt f, cạnh ngược thêm f (để lượt sau có thể trả lại hàng), cộng f × dist[n] vào tổng cước.',
  in: 'In số tấn chở được và tổng cước nhỏ nhất.',
};

export const sim: SimDef<H18Input, H18State, undefined> = {
  ...coreH18,
  lessonCode: 'H18',
  View: H18View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};

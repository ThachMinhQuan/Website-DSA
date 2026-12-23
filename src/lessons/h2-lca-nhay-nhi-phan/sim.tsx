import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreH2, type H2Input, type H2State } from './trace';
import { H2View } from './View';

export const lineNotes: Record<string, string> = {
  goc: 'Gốc nhảy lên chính nó: nhảy quá đà vẫn dừng ở gốc, không ra ngoài cây.',
  lap: 'Nhảy 2^k bậc = nhảy 2^(k−1) bậc hai lần. Hàng k chỉ cần hàng k − 1.',
  hoi: 'Cho u là đỉnh sâu hơn.',
  nang: 'Tách hiệu độ sâu thành tổng các lũy thừa 2 (các bit 1), mỗi bit nhảy một lần: u lên cùng độ sâu với v.',
  so: 'Hai đích khác nhau: chúng còn ở dưới LCA, nhảy được. Trùng nhau: có thể đã vượt quá LCA, bỏ qua.',
  nhay: 'Nhảy cả hai đỉnh cùng 2^k bậc.',
  cha: 'Sau vòng lặp, u và v là hai con khác nhau của LCA: lấy cha.',
  in: 'In LCA. Nếu sau khi nâng u = v thì v là tổ tiên của u, đáp án là v.',
};

export const sim: SimDef<H2Input, H2State, undefined> = {
  ...coreH2,
  lessonCode: 'H2',
  View: H2View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};

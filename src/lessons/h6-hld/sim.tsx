import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreH6, type H6Input, type H6State } from './trace';
import { H6View } from './View';

export const lineNotes: Record<string, string> = {
  nang: 'Con nặng của p là con có cây con lớn nhất. Cạnh tới con nặng là cạnh nặng, các cạnh khác là cạnh nhẹ.',
  chuoi: 'Đỉnh không phải con nặng của cha mở đầu một chuỗi; đi theo con nặng xuống và đánh pos liên tiếp, nên mỗi chuỗi là một đoạn.',
  sua: 'Đặt lại giá trị ở ô pos[u] của cây phân đoạn.',
  doan: 'Đỉnh có đầu chuỗi sâu hơn: cả đoạn từ đầu chuỗi tới nó nằm trên đường. Lấy max đoạn đó rồi nhảy qua cạnh nhẹ lên cha của đầu chuỗi.',
  cuoi: 'Hai đỉnh cùng chuỗi: phần còn lại là một đoạn liên tiếp giữa chúng.',
  in: 'In max trên đường đi.',
};

export const sim: SimDef<H6Input, H6State, undefined> = {
  ...coreH6,
  lessonCode: 'H6',
  View: H6View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};

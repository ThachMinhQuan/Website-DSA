import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreB4, type B4Input, type B4State } from './trace';
import { B4View } from './View';

export const lineNotes: Record<string, string> = {
  'con-lon': 'Chọn con lớn hơn: nếu đổi cha với con nhỏ hơn thì con lớn sẽ đứng dưới một giá trị nhỏ hơn nó, sai tính chất heap.',
  dung: 'Cha không nhỏ hơn con lớn nhất: phần dưới đã là heap, dừng.',
  doi: 'Mỗi lần đổi, phần tử đi xuống một tầng: một lần vun tốn tối đa log₂ n lần đổi.',
  'xay-dong': 'Các nút từ n/2 trở đi là lá. Vun từ nút cha cuối cùng về gốc: tổng chỉ O(n), vì phần lớn nút ở gần đáy, vun rất ngắn.',
  'lay-max': 'Gốc là phần tử lớn nhất của heap: đổi nó về cuối phần heap, đó là vị trí cuối cùng của nó.',
  'vun-lai': 'Heap nhỏ đi một phần tử; chỉ gốc có thể sai nên vun gốc xuống.',
  'in-kq': 'Không dùng mảng phụ: sắp xếp tại chỗ, O(1) bộ nhớ thêm.',
};

export const sim: SimDef<B4Input, B4State, undefined> = {
  ...coreB4,
  lessonCode: 'B4',
  View: B4View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};

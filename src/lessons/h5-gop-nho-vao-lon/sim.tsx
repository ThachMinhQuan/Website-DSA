import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreH5, type H5Input, type H5State } from './trace';
import { H5View } from './View';

export const lineNotes: Record<string, string> = {
  tao: 'Mỗi đỉnh bắt đầu với tập một phần tử: màu của nó.',
  dem: 'Duyệt ngược thứ tự BFS nên mọi con của v đã đổ tập vào v: tập của v là tập màu cả cây con.',
  doi: 'Nếu tập của con lớn hơn thì đổi chỗ hai tập (O(1)): luôn đổ tập nhỏ vào tập lớn.',
  do: 'Chép từng màu của tập nhỏ sang tập lớn. Mỗi màu bị chép thì tập chứa nó lớn ít nhất gấp đôi.',
  in: 'In đáp án của từng đỉnh.',
};

export const sim: SimDef<H5Input, H5State, undefined> = {
  ...coreH5,
  lessonCode: 'H5',
  View: H5View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};

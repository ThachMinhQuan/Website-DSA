import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreH14, type H14Input, type H14State } from './trace';
import { H14View } from './View';

export const lineNotes: Record<string, string> = {
  lop: 'Đầu pha: mọi hàng chưa ghép ở lớp 0, hàng đã ghép chưa có lớp.',
  bfs: 'BFS: từ hàng u qua cột v, nếu v đang ghép với hàng w chưa có lớp thì w ở lớp sau u.',
  doi: 'DFS chỉ đi từ lớp d xuống lớp d + 1: mọi đường tìm được đều là đường tăng ngắn nhất.',
  tang: 'Gặp cột trống: đảo cả đường trên ngăn xếp, số cặp tăng 1. Root tiếp theo dùng tiếp các con trỏ it.',
  'that-bai': 'Hàng này không dẫn tới cột trống nào: gán lớp vô cực, cả pha không ghé lại.',
  konig: 'Hết đường tăng. Đi luân phiên từ các hàng trống: hàng → cột theo cạnh bất kỳ, cột → hàng theo cạnh ghép; ghi lại tập Z.',
  phu: 'Phủ nhỏ nhất = hàng ngoài Z cộng cột trong Z; số phần tử đúng bằng số cặp ghép.',
  in: 'In số lượt quét, danh sách hàng, danh sách cột.',
};

export const sim: SimDef<H14Input, H14State, undefined> = {
  ...coreH14,
  lessonCode: 'H14',
  View: H14View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};

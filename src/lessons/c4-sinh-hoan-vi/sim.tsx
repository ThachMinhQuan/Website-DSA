import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreC4, type C4Input, type C4State } from './trace';
import { C4View } from './View';

export const lineNotes: Record<string, string> = {
  'tim-i': 'Từ phải sang, tìm vị trí i đầu tiên có a[i] < a[i + 1]. Phần sau i giảm dần: đó đã là cách xếp lớn nhất của đuôi.',
  het: 'Không có i: cả dãy giảm dần, đây là hoán vị cuối cùng.',
  'tim-j': 'Đuôi giảm dần, nên số đầu tiên từ phải lớn hơn a[i] chính là số nhỏ nhất trong đuôi lớn hơn a[i].',
  doi: 'Tăng vị trí i lên ít nhất có thể.',
  dao: 'Sau khi đổi, đuôi vẫn giảm dần; đảo ngược để đuôi tăng dần, tức là nhỏ nhất.',
  in: 'Mỗi lần sinh O(n) trong trường hợp xấu, trung bình O(1) bước đổi chỗ.',
};

export const sim: SimDef<C4Input, C4State, undefined> = {
  ...coreC4,
  lessonCode: 'C4',
  View: C4View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};

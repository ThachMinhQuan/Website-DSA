import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreE8, type E8Input, type E8State } from './trace';
import { E8View } from './View';

export const lineNotes: Record<string, string> = {
  xuoi: 'Loại có đủ món để lấp đầy túi thì số lượng không còn là ràng buộc. Duyệt j tăng dần: dp[j − w] có thể đã chứa loại này, nên lấy thêm được nữa.',
  tach: 'Tách c món thành các gói 1, 2, 4, ..., phần dư. Mọi số từ 0 đến c đều ghép được từ một tập con các gói, nên chọn gói thay cho chọn số món.',
  nguoc: 'Mỗi gói là một món của cái túi 0/1. Duyệt j giảm dần để dp[j − pw] vẫn là giá trị trước khi xét gói này.',
  'in-kq': 'dp[W] là giá trị lớn nhất với tổng khối lượng không quá W.',
};

export const sim: SimDef<E8Input, E8State, undefined> = {
  ...coreE8,
  lessonCode: 'E8',
  View: E8View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};

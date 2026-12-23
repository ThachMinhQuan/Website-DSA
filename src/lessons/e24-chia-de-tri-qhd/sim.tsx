import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreE24, type E24Input, type E24State } from './trace';
import { E24View } from './View';

export const lineNotes: Record<string, string> = {
  'mot-ca': 'Tầng đầu: một ca chở cả i việc, chi phí i · P[i].',
  tang: 'Mỗi tầng t tính cả hàng dp[t][·] từ hàng dp[t − 1][·] bằng một lần chia để trị.',
  giua: 'Tính điểm giữa trước. Kết quả opt của nó chặn khoảng thử cho hai nửa.',
  thu: 'Thử điểm cắt j: các ca trước chia j việc đầu, ca cuối gồm việc j + 1..mid.',
  ghi: 'Lưu dp[t][mid] và opt. Nửa trái dùng [optl, opt], nửa phải dùng [opt, optr].',
  'in-kq': 'n việc, đúng k ca.',
};

export const sim: SimDef<E24Input, E24State, undefined> = {
  ...coreE24,
  lessonCode: 'E24',
  View: E24View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};

import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreA5, type A5Input, type A5State } from './trace';
import { A5View } from './View';

export const lineNotes: Record<string, string> = {
  'nt-nho': 'Sàng thường (bài A4) đến √R ≤ 10^6. Tính căn bằng số nguyên rồi chỉnh lại để tránh sai số làm tròn.',
  'khoi-tao': 'Không thể tạo mảng cỡ R = 10^12. Chỉ tạo R − L + 1 ô, ô k ứng với số L + k: đây là phép dời chỉ số.',
  'vong-p': 'Mọi hợp số trong đoạn có ước nguyên tố ≤ √R, nên chỉ cần các p này.',
  'boi-dau': '(L + p − 1) / p là ⌈L/p⌉ viết bằng phép chia nguyên. max với p² để không gạch chính p khi p nằm trong đoạn.',
  'vong-x': 'Duyệt các bội của p trong đoạn theo bước p.',
  gach: 'Số x nằm ở ô x − L. Quên trừ L là lỗi hay gặp nhất của bài này.',
  'so-1': 'Số 1 không có ước nguyên tố nên không bị gạch; phải xử lý riêng khi L = 1.',
  dem: 'Các ô còn lại là số nguyên tố trong [L, R].',
};

export const sim: SimDef<A5Input, A5State, undefined> = {
  ...coreA5,
  lessonCode: 'A5',
  View: A5View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};

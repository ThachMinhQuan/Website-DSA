import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreA16, type A16Input, type A16State } from './trace';
import { A16View } from './View';

export const lineNotes: Record<string, string> = {
  vong: 'Bắt đầu từ x ≡ 0 (mod 1), đúng với mọi số nguyên, rồi gộp lần lượt từng phương trình.',
  'gop-gcd': 'Euclid mở rộng cho cả g = gcd(M, m_i) và hệ số p với M·p + m_i·q = g.',
  'gop-kiem': 'x = R + M·t thỏa phương trình mới khi M·t ≡ r_i − R (mod m_i). Có nghiệm t khi và chỉ khi g chia hết r_i − R.',
  'gop-t': 'Chia cho g rồi nhân với nghịch đảo p của M/g theo modulo m_i/g. Tích hai số < 10^9 nhưng nhân dồn dùng __int128 cho chắc.',
  'gop-x': 'Modulo mới là BCNN(M, m_i) = M / g · m_i. Lấy dư để R là nghiệm nhỏ nhất không âm.',
  'in-kq': 'R nằm trong [0, M), là nghiệm nhỏ nhất không âm của cả hệ.',
};

export const sim: SimDef<A16Input, A16State, undefined> = {
  ...coreA16,
  lessonCode: 'A16',
  View: A16View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};

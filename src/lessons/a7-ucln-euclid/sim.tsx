import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreA7, type A7Input, type A7State } from './trace';
import { A7View } from './View';

export const lineNotes: Record<string, string> = {
  vong: 'Lặp đến khi b = 0. Khi đó a là ƯCLN, vì gcd(a, 0) = a.',
  du: 'r = a mod b là phần thừa sau khi cắt ⌊a/b⌋ hình vuông cạnh b. Một phép chia thay cho nhiều lần trừ.',
  doi: 'gcd(a, b) = gcd(b, a mod b). Nếu a < b thì lần lặp đầu chỉ đổi chỗ hai số.',
  'tra-ve': 'Sau mỗi hai vòng lặp, a giảm ít nhất một nửa: tổng O(log min(a, b)) vòng.',
  'main-g': 'C++17 có sẵn std::gcd trong <numeric>, Python có math.gcd; tự viết để hiểu cách chạy.',
  bcnn: 'a · b = ƯCLN · BCNN. Chia a cho g trước rồi mới nhân b: a · b tới 10^18 vẫn vừa, nhưng chia trước an toàn cả khi a, b lớn hơn.',
};

export const sim: SimDef<A7Input, A7State, undefined> = {
  ...coreA7,
  lessonCode: 'A7',
  View: A7View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};

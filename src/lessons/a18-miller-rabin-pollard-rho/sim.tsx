import type { SimDef } from '../../components/sim-types';
import cpp from './code.cpp?raw';
import py from './code.py?raw';
import { coreA18, type A18Input, type A18State } from './trace';
import { A18View } from './View';

export const lineNotes: Record<string, string> = {
  'mr-nho': 'Loại nhanh các số chia hết cho một cơ số nhỏ. Bước này cũng bảo đảm n lẻ và n > 37 ở phần sau.',
  'mr-tach': 'Viết n − 1 = 2^s · d với d lẻ: chia 2 cho tới khi d lẻ.',
  'mr-co-so': '12 số nguyên tố đầu tiên làm cơ số là đủ để kết luận chắc chắn với mọi n < 3,3·10^24, nên đủ cho 64 bit.',
  'mr-mu': 'Lũy thừa nhanh (bài A9). Phép nhân dùng __int128 vì tích hai số dưới 10^18 lên tới 10^36.',
  'mr-qua': 'x = 1 hoặc x = n − 1: các phần tử sau của dãy đều bằng 1, cơ số này không bắt được lỗi.',
  'mr-binh-phuong': 'Bình phương tối đa s − 1 lần, chờ gặp n − 1.',
  'mr-hop-so': 'Nếu n nguyên tố thì dãy phải gặp n − 1 trước khi thành 1 (căn bậc hai của 1 theo modulo số nguyên tố chỉ là ±1). Không gặp nghĩa là n hợp số.',
  'mr-nguyen-to': 'Mọi cơ số đều cho qua: với bộ cơ số này, n chắc chắn nguyên tố.',
  'rho-chon': 'Hàm f(v) = v² + c. Nếu thất bại (gcd = n) thì đổi c và chạy lại.',
  'rho-buoc': 'Floyd: rùa đi 1 bước, thỏ đi 2 bước. Theo modulo ước p chưa biết, dãy lặp lại sau khoảng √p bước.',
  'rho-gcd': 'p chia hết x − y đúng khi rùa và thỏ trùng nhau theo modulo p. gcd với n lấy ra p (hoặc bội của p) mà không cần biết p.',
  'rho-tim-thay': 'gcd = n nghĩa là gặp nhau theo modulo n luôn: thử c khác.',
  'pt-nt': 'Mỗi số được kiểm tra nguyên tố trước khi tìm ước.',
  'pt-chia': 'Tách n = d · (n/d) rồi phân tích đệ quy từng phần.',
  'in-kq': 'Sắp xếp các thừa số rồi gom các số bằng nhau thành lũy thừa.',
};

export const sim: SimDef<A18Input, A18State, undefined> = {
  ...coreA18,
  lessonCode: 'A18',
  View: A18View,
  initialAux: undefined,
  files: [
    { id: 'cpp', label: 'C++', lang: 'cpp', src: cpp },
    { id: 'py', label: 'Python', lang: 'python', src: py },
  ],
  lineNotes,
};

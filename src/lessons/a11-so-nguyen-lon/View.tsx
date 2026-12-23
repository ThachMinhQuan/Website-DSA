import type { ViewProps } from '../../components/sim-types';
import type { Role } from '../../engine/types';
import { GridView } from '../../renderers/GridView';
import type { A11Input, A11State } from './trace';

const SYM: Record<string, string> = { '+': '+', '-': '−', '*': '×', '/': ':' };

/** Đặt tính cộng, trừ, nhân: cột c bên trái ứng với vị trí k = W − 1 − c. */
function Column({ s, anchor }: { s: A11State; anchor: string }) {
  const mulMode = s.op === '*';
  const W = mulMode ? s.a.length + s.b.length : Math.max(s.a.length, s.b.length) + (s.op === '+' ? 1 : 0);
  const at = (str: string, k: number) => (k < str.length ? str[str.length - 1 - k] : '');
  const rowsK: string[][] = [];
  const cols = Array.from({ length: W }, (_, c) => W - 1 - c);
  rowsK.push(cols.map((k) => (s.top[k] ? (s.top[k] === '-1' ? '−1' : `+${s.top[k]}`) : '')));
  rowsK.push(cols.map((k) => at(s.a, k)));
  rowsK.push(cols.map((k) => at(s.b, k)));
  rowsK.push(cols.map((k) => s.res[k] ?? ''));
  const roles = new Map<string, Role>();
  const set = (r: number, k: number, role: Role) => {
    if (k >= 0 && k < W) roles.set(`${r},${W - 1 - k}`, role);
  };
  cols.forEach((k) => {
    roles.set(`0,${W - 1 - k}`, 'chua-xet');
    if (s.res[k] !== undefined) set(3, k, s.phase === 'xong' ? 'ket-qua' : 'da-chot');
  });
  if (mulMode) {
    if (s.i >= 0) set(1, s.i, 'dang-xet');
    if (s.j >= 0) {
      set(2, s.j, 'dang-xet');
      set(3, s.i + s.j, 'so-sanh');
    }
    if (s.phase === 'nho' && s.k >= 0) {
      set(3, s.k, 'so-sanh');
      set(3, s.k + 1, 'dang-xet');
    }
  } else if (s.k >= 0) {
    set(1, s.k, 'dang-xet');
    set(2, s.k, 'dang-xet');
    if (anchor.endsWith('-ghi')) set(3, s.k, 'so-sanh');
    if (s.top[s.k]) set(0, s.k, 'so-sanh');
  }
  const big = Math.max(1, ...rowsK.flat().map((v) => v.length));
  const topLabel = s.op === '-' ? 'mượn' : 'nhớ';
  const resLabel = mulMode ? (s.phase === 'tinh' ? 'c[k]' : '=') : '=';
  return (
    <div>
      <GridView
        values={rowsK}
        roles={roles}
        rowHeaders={[topLabel, s.neg ? 'B' : 'A', `${SYM[s.op]} ${s.neg ? 'A' : 'B'}`, resLabel]}
        colHeaders={cols.map(String)}
        corner="cột"
        cellW={Math.max(30, big * 9 + 14)}
        cellH={32}
        title="Đặt tính theo cột, cột 0 là hàng đơn vị ở bên phải"
      />
      {mulMode && s.phase === 'tinh' && (
        <p className="text-sm text-muted mt-1">Hàng c[k] cộng dồn mọi tích a[i]·b[j] với i + j = k, chưa xử lý nhớ: một ô có thể lớn hơn 9.</p>
      )}
    </div>
  );
}

function Division({ s }: { s: A11State }) {
  const n = s.a.length;
  const values = [s.a.split(''), Array.from({ length: n }, (_, t) => s.q[t] ?? '')];
  const roles = new Map<string, Role>();
  for (let t = 0; t < n; t++) {
    if (t < s.q.length) {
      roles.set(`0,${t}`, 'loai');
      roles.set(`1,${t}`, s.phase === 'xong' ? 'ket-qua' : 'da-chot');
    }
  }
  if (s.k >= 0) {
    roles.set(`0,${s.k}`, 'dang-xet');
    if (s.k < s.q.length) roles.set(`1,${s.k}`, 'so-sanh');
  }
  return (
    <div>
      <GridView values={values} roles={roles} rowHeaders={['A', 'thương']} cellW={30} cellH={32} title="Chia từ trái sang phải, mỗi chữ số của A cho một chữ số của thương" />
      <p className="font-mono text-[0.95rem] mt-2">
        B = {s.b}, số dư hiện tại r = <b>{s.r}</b>
      </p>
    </div>
  );
}

export function A11View({ step }: ViewProps<A11Input, A11State, undefined>) {
  const s = step.state;
  return (
    <div className="grid gap-3">
      <div className="font-mono text-[0.95rem] break-all">
        {s.op === '-' && s.neg ? `${s.b} − ${s.a} = −(${s.a} − ${s.b})` : `${s.a} ${SYM[s.op]} ${s.b}`}
        {s.out !== null && <> = <b>{s.op === '/' ? s.out.replace(' ', ' dư ') : s.out}</b></>}
      </div>
      <div className="max-w-full overflow-x-auto">{s.op === '/' ? <Division s={s} /> : <Column s={s} anchor={step.anchor} />}</div>
    </div>
  );
}

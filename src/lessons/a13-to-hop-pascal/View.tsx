import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import type { Role } from '../../engine/types';
import { GridView, type GridArrow } from '../../renderers/GridView';
import { MOD, type A13Input, type A13State } from './trace';

function Pascal({ s, rm }: { s: A13State; rm: Map<string, Role> }) {
  const N = s.n;
  const values = s.C.map((row) => row.map((v) => (v >= 0 ? String(v) : '')));
  const roles = new Map<string, Role>();
  s.C.forEach((row, i) => row.forEach((v, j) => roles.set(`${i},${j}`, rm.get(`${i},${j}`) ?? (v >= 0 ? 'da-chot' : 'chua-xet'))));
  const arrows: GridArrow[] =
    s.phase === 'p-cong'
      ? [
          { from: [s.i - 1, s.j - 1], to: [s.i, s.j] },
          { from: [s.i - 1, s.j], to: [s.i, s.j] },
        ]
      : [];
  const big = Math.max(1, ...values.flat().map((v) => v.length));
  return (
    <GridView
      values={values}
      roles={roles}
      arrows={arrows}
      rowHeaders={Array.from({ length: s.C.length }, (_, i) => `i = ${i}`)}
      colHeaders={Array.from({ length: N + 1 }, (_, j) => `j=${j}`)}
      cellW={Math.max(36, big * 9 + 16)}
      cellH={30}
      title="Tam giác Pascal: C[i][j] là số cách chọn j phần tử từ i phần tử"
    />
  );
}

function Fact({ s, rm }: { s: A13State; rm: Map<string, Role> }) {
  const N = s.n;
  const values = Array.from({ length: N + 1 }, (_, i) => {
    const f = s.fact[i];
    const v = s.inv[i];
    const prod = f >= 0 && v >= 0 ? String(Number((BigInt(f) * BigInt(v)) % BigInt(MOD))) : '';
    return [f >= 0 ? String(f) : '', v >= 0 ? String(v) : '', prod];
  });
  const roles = new Map<string, Role>();
  for (let i = 0; i <= N; i++) {
    roles.set(`${i},0`, rm.get(`f:${i}`) ?? (s.fact[i] >= 0 ? 'da-chot' : 'chua-xet'));
    roles.set(`${i},1`, rm.get(`i:${i}`) ?? (s.inv[i] >= 0 ? 'da-chot' : 'chua-xet'));
    roles.set(`${i},2`, 'chua-xet');
  }
  return (
    <div>
      <GridView
        values={values}
        roles={roles}
        rowHeaders={Array.from({ length: N + 1 }, (_, i) => `i = ${i}`)}
        colHeaders={['fact[i] = i!', 'inv[i] = 1/i!', 'tích mod p']}
        cellW={112}
        cellH={28}
        title="Bảng giai thừa và nghịch đảo giai thừa theo modulo p"
      />
      <p className="text-sm text-muted mt-1">Cột cuối luôn bằng 1: inv[i] đúng là nghịch đảo của i! theo modulo p = 10^9 + 7.</p>
    </div>
  );
}

export function A13View({ step }: ViewProps<A13Input, A13State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  return (
    <div className="grid gap-3">
      <div className="font-mono text-[0.95rem]">
        n = {s.n}, k = {s.k}
        {s.A !== null && <> · A(n, k) = <b>{s.A}</b></>}
        {s.Cv !== null && <> · C(n, k) = <b>{s.Cv}</b></>}
      </div>
      <div className="max-w-[36rem]">{s.mode === 'pascal' ? <Pascal s={s} rm={rm} /> : <Fact s={s} rm={rm} />}</div>
    </div>
  );
}

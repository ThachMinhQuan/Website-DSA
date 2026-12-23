import type { ViewProps } from '../../components/sim-types';
import type { Role } from '../../engine/types';
import { GridView } from '../../renderers/GridView';
import type { A10Input, A10State } from './trace';

const PER_ROW = 10;
const SHOW_COPRIME = 60;

function sigmaTerm(p: number, e: number): number {
  let s = 1;
  let t = 1;
  for (let i = 0; i < e; i++) {
    t *= p;
    s += t;
  }
  return s;
}

function FactorTable({ s, anchor }: { s: A10State; anchor: string }) {
  if (s.f.length === 0) return <p className="text-muted text-sm">n = 1: không có thừa số, phi = cnt = sum = 1.</p>;
  const all = anchor === 'in-kq';
  // mức đã xong của dòng r: 0 chưa gì, 1 đã nhân phi, 2 đã nhân cnt, 3 xong
  const level = (r: number): number => {
    if (all || r < s.k) return 3;
    if (r > s.k) return 0;
    return anchor === 'f-phi' ? 1 : anchor === 'f-dem' ? 2 : anchor === 'f-tong' ? 3 : 0;
  };
  const values: string[][] = s.f.map(([p, e], r) => {
    const lv = level(r);
    return [e > 1 ? `${p}^${e}` : String(p), lv >= 1 ? `×${p - 1}/${p}` : '', lv >= 2 ? `×${e + 1}` : '', lv >= 3 ? `×${sigmaTerm(p, e)}` : ''];
  });
  values.push(['= ', String(s.phi), String(s.cnt), String(s.sum)]);
  const roles = new Map<string, Role>();
  s.f.forEach((_, r) => {
    const lv = level(r);
    for (let c = 1; c <= 3; c++) roles.set(`${r},${c}`, c === lv && r === s.k ? 'dang-xet' : c <= lv ? 'da-chot' : 'chua-xet');
  });
  for (let c = 1; c <= 3; c++) roles.set(`${s.f.length},${c}`, all ? 'ket-qua' : 'chua-xet');
  const big = Math.max(...values.flat().map((v) => v.length));
  return (
    <GridView
      values={values}
      roles={roles}
      colHeaders={['p^e', 'phi', 'cnt', 'sum']}
      cellW={Math.max(64, big * 9 + 16)}
      cellH={32}
      title="Bảng nhân tử của từng thừa số và giá trị hiện có của phi, cnt, sum"
    />
  );
}

function DivisorTable({ s, anchor }: { s: A10State; anchor: string }) {
  const kk = s.k >= 0 && anchor !== 'f-phi' ? s.k : anchor === 'in-kq' ? s.f.length - 1 : -1;
  if (kk < 0) return null;
  let rows = [1];
  for (let r = 0; r < kk; r++) {
    const [p, e] = s.f[r];
    const next: number[] = [];
    for (const v of rows) for (let t = 0, pw = 1; t <= e; t++, pw *= p) next.push(v * pw);
    rows = next.sort((a, b) => a - b);
  }
  const [p, e] = s.f[kk];
  const cols: number[] = [];
  for (let t = 0, pw = 1; t <= e; t++, pw *= p) cols.push(pw);
  if (rows.length > 16 || cols.length > 8) {
    return (
      <p className="text-sm text-muted">
        Bảng ước có {rows.length} × {cols.length} ô, quá lớn để vẽ. Số ô chính là cnt, tổng các ô chính là sum.
      </p>
    );
  }
  const values = rows.map((a) => cols.map((b) => String(a * b)));
  const roles = new Map<string, Role>();
  rows.forEach((_, r) => cols.forEach((__, c) => roles.set(`${r},${c}`, kk === s.k ? 'dang-xet' : 'ket-qua')));
  const big = String(rows[rows.length - 1] * cols[cols.length - 1]).length;
  return (
    <div>
      <p className="text-sm mb-1">
        Ước của {s.f.slice(0, kk + 1).map(([q, t]) => (t > 1 ? `${q}^${t}` : String(q))).join(' · ')}: mỗi ô = (ước ở đầu hàng) × (lũy thừa của {p} ở đầu cột)
      </p>
      <GridView
        values={values}
        roles={roles}
        rowHeaders={rows.map(String)}
        colHeaders={cols.map(String)}
        corner="×"
        cellW={Math.max(46, big * 10 + 14)}
        cellH={30}
        title={`Bảng ước: ${rows.length} hàng nhân ${cols.length} cột`}
      />
    </div>
  );
}

function CoprimeGrid({ s, anchor }: { s: A10State; anchor: string }) {
  if (s.n > SHOW_COPRIME || s.phase !== 'ct') return null;
  const ps = s.f.slice(0, s.applied).map(([p]) => p);
  const vs = Array.from({ length: s.n }, (_, i) => i + 1);
  const rows: number[][] = [];
  for (let i = 0; i < vs.length; i += PER_ROW) rows.push(vs.slice(i, i + PER_ROW));
  const left = vs.filter((v) => ps.every((p) => v % p !== 0)).length;
  const done = anchor === 'in-kq';
  const role = (v: number): Role => {
    const hit = ps.find((p) => v % p === 0);
    if (hit !== undefined) return s.k >= 0 && hit === s.f[s.k][0] && anchor === 'f-phi' ? 'so-sanh' : 'loai';
    return done ? 'ket-qua' : 'chua-xet';
  };
  return (
    <div>
      <p className="text-sm mb-1">
        Các số 1..{s.n}: gạch số chia hết cho {ps.length ? ps.join(', ') : 'thừa số đã xét'}. Còn lại {left} số = phi.
      </p>
      <div className="max-w-[24rem]">
        <GridView
          values={rows.map((r) => r.map(String))}
          roles={new Map(rows.flatMap((r, i) => r.map((v, c) => [`${i},${c}`, role(v)] as [string, Role])))}
          cellW={34}
          cellH={30}
          title={`Các số từ 1 đến ${s.n}, số bị gạch là số chia hết cho thừa số đã xét`}
        />
      </div>
    </div>
  );
}

export function A10View({ step }: ViewProps<A10Input, A10State, undefined>) {
  const s = step.state;
  const fx = s.f.map(([p, e], i) => (
    <span key={i}>
      {i ? ' · ' : ''}
      {p}
      {e > 1 && <sup>{e}</sup>}
    </span>
  ));
  return (
    <div className="grid gap-4">
      <div className="font-mono text-[0.95rem] leading-7">
        <div>
          n = {s.n}
          {s.f.length > 0 && <> = {fx}</>}
          {s.phase === 'pt' && s.x > 1 && s.f.length > 0 && <> · {s.x}</>}
        </div>
        {s.phase === 'pt' && (
          <div className="text-accent">
            x còn lại = {s.x}
            {s.d !== null && (
              <>
                , đang thử d = {s.d} (d·d = {s.d * s.d})
              </>
            )}
          </div>
        )}
      </div>
      {s.phase === 'ct' && (
        <>
          <div className="max-w-[26rem]">
            <p className="text-sm mb-1">Mỗi thừa số nhân một nhân tử vào phi, cnt, sum; dòng cuối là giá trị hiện có</p>
            <FactorTable s={s} anchor={step.anchor} />
          </div>
          <div className="grid gap-4 max-w-[26rem]">
            <DivisorTable s={s} anchor={step.anchor} />
            <CoprimeGrid s={s} anchor={step.anchor} />
          </div>
        </>
      )}
    </div>
  );
}

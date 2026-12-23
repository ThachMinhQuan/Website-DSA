import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import type { Role } from '../../engine/types';
import { ArrayView } from '../../renderers/ArrayView';
import { GridView, type GridArrow } from '../../renderers/GridView';
import type { A15Input, A15State } from './trace';

/** Đường núi của dãy ngoặc: "(" đi lên, ")" đi xuống. Phần ( A ) tô màu nhấn, phần B màu thường. */
function Mountain({ m, i }: { m: number; i: number }) {
  const B = m - 1 - i;
  const seq = '(' + '('.repeat(i) + ')'.repeat(i) + ')' + '('.repeat(B) + ')'.repeat(B);
  const split = 2 * i + 2;
  const STEP = 22;
  const H = 18;
  const maxH = Math.max(i + 1, B, 1);
  const top = 16;
  const base = top + maxH * H;
  const width = seq.length * STEP + 20;
  let y = 0;
  const pts: [number, number][] = [[10, base]];
  for (const ch of seq) {
    y += ch === '(' ? 1 : -1;
    pts.push([10 + pts.length * STEP, base - y * H]);
  }
  const path = (from: number, to: number) => pts.slice(from, to + 1).map(([x, yy]) => `${x},${yy}`).join(' ');
  return (
    <div>
      <svg viewBox={`0 0 ${width} ${base + 26}`} width="100%" style={{ maxWidth: width * 1.4 }} role="img" aria-label="Đường núi của một dãy ngoặc đúng dạng ( A ) B">
        <line x1={6} x2={width - 6} y1={base} y2={base} className="svg-line" />
        <polyline points={path(0, split)} fill="none" className="svg-accent-stroke" strokeWidth={3} />
        {B > 0 && <polyline points={path(split, seq.length)} fill="none" className="svg-ink-stroke" strokeWidth={2} />}
        {seq.split('').map((ch, t) => (
          <text key={t} x={10 + t * STEP + STEP / 2} y={base + 18} textAnchor="middle" fontSize={13} fontFamily="var(--font-mono)" className={t < split ? 'svg-accent' : 'svg-ink'}>
            {ch}
          </text>
        ))}
      </svg>
      <p className="text-sm text-muted">
        Một dãy ví dụ: phần đậm là ( A ) với A có {i} cặp, phần còn lại là B có {B} cặp. Đường không bao giờ xuống dưới mặt đất.
      </p>
    </div>
  );
}

export function A15View({ step }: ViewProps<A15Input, A15State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  if (s.op === 'cat') {
    return (
      <div className="grid gap-3">
        <ArrayView
          values={s.cat.map((v) => (v >= 0 ? v : ''))}
          roles={s.cat.map((v, t) => rm.get(`c:${t}`) ?? (v >= 0 ? 'da-chot' : 'chua-xet'))}
          cell={Math.max(44, String(Math.max(...s.cat)).length * 10 + 14)}
          maxScale={1.2}
          title="Mảng cat[0..n], chỉ số là số cặp ngoặc"
        />
        {step.anchor === 'c-cong' && <Mountain m={s.m} i={s.i} />}
      </div>
    );
  }
  const values = s.f.slice(1).map((row) => row.map((v) => (v >= 0 ? String(v) : '')));
  const roles = new Map<string, Role>();
  s.f.slice(1).forEach((row, r) => row.forEach((v, c) => roles.set(`${r},${c}`, rm.get(`${r + 1},${c}`) ?? (v >= 0 ? 'da-chot' : 'chua-xet'))));
  if (step.anchor === 'k-mot-em') s.f[1].forEach((_, c) => roles.set(`0,${c}`, 'so-sanh'));
  const arrows: GridArrow[] =
    step.anchor === 'k-cong'
      ? [
          { from: [s.j - 2, s.s], to: [s.j - 1, s.s] },
          { from: [s.j - 1, s.s - 1], to: [s.j - 1, s.s] },
        ]
      : [];
  const big = Math.max(1, ...values.flat().map((v) => v.length));
  return (
    <div className="grid gap-2">
      <GridView
        values={values}
        roles={roles}
        arrows={arrows}
        rowHeaders={Array.from({ length: s.k }, (_, r) => `${r + 1} em`)}
        colHeaders={Array.from({ length: s.n + 1 }, (_, c) => `${c}`)}
        corner="số kẹo"
        cellW={Math.max(36, big * 9 + 16)}
        cellH={30}
        title="Bảng f[j][s]: số cách chia s viên kẹo cho j em"
      />
      <p className="text-sm text-muted">Mỗi ô bằng ô phía trên cộng ô bên trái: đếm đường đi trên lưới, kết quả là C(n + k − 1, k − 1).</p>
    </div>
  );
}

import { useId } from 'react';
import type { ViewProps } from '../../components/sim-types';
import type { Role } from '../../engine/types';
import { ArrowMarkers, RoleBox } from '../../renderers/RoleBox';
import type { I10Input, I10State } from './trace';

const COL = 66;
const PAD = 34;
const NW = 52;
const NH = 30;
const ROW0 = 96;
const ROWH = 96;

export function I10View({ step }: ViewProps<I10Input, I10State, undefined>) {
  const uid = useId().replace(/:/g, '');
  const s = step.state;
  if (!s.len.length) return <p className="text-sm">{step.message}</p>;
  const m = s.len.length;
  // hàng: trạng thái gốc/không phải bản sao ở hàng 0; bản sao xếp xuống dưới theo len
  const rowOf: number[] = new Array<number>(m).fill(0);
  const used = new Map<number, number>();
  for (let v = 0; v < m; v++) {
    if (!s.clone[v]) continue;
    const k = (used.get(s.len[v]) ?? 0) + 1;
    used.set(s.len[v], k);
    rowOf[v] = k;
  }
  const maxRow = Math.max(0, ...rowOf);
  const at = (v: number) => ({ x: PAD + s.len[v] * COL + NW / 2, y: ROW0 + rowOf[v] * ROWH });
  const maxLen = Math.max(...s.len, s.s.length);
  const width = PAD * 2 + maxLen * COL + NW;
  const height = ROW0 + maxRow * ROWH + 74;
  const hot = new Set(s.hot);
  const path = new Set(s.path);
  const role = (v: number): Role => {
    if (v === s.cur) return 'dang-xet';
    if (v === s.target) return 'ket-qua';
    if (path.has(v)) return 'so-sanh';
    return 'chua-xet';
  };
  const curve = (a: { x: number; y: number }, b: { x: number; y: number }, up: boolean) => {
    const dx = b.x - a.x;
    const lift = 18 + Math.min(60, Math.abs(dx) * 0.22);
    const sameRow = a.y === b.y;
    const cx = (a.x + b.x) / 2 + (sameRow ? 0 : up ? -18 : 18);
    const cy = sameRow ? a.y + (up ? -lift : lift) : (a.y + b.y) / 2;
    const sy = a.y + (sameRow ? (up ? -NH / 2 : NH / 2) : b.y > a.y ? NH / 2 : -NH / 2);
    const ey = b.y + (sameRow ? (up ? -NH / 2 : NH / 2) : b.y > a.y ? -NH / 2 - 2 : NH / 2 + 2);
    const sx = a.x + (sameRow ? (dx > 0 ? 10 : -10) : 0);
    const ex = b.x + (sameRow ? (dx > 0 ? -10 : 10) : 0);
    return { d: `M${sx},${sy} Q${cx},${cy} ${ex},${ey}`, lx: (sx + 2 * cx + ex) / 4, ly: (sy + 2 * cy + ey) / 4 };
  };

  return (
    <div className="space-y-3">
      <svg viewBox={`0 0 ${width} ${height}`} width="100%" style={{ maxWidth: width * 1.4 }} role="img" aria-label="Automat hậu tố: trạng thái, cạnh chuyển và liên kết hậu tố">
        <ArrowMarkers prefix={uid} />
        {Array.from({ length: maxLen + 1 }, (_, L) => (
          <text key={`h${L}`} x={PAD + L * COL + NW / 2} y={14} textAnchor="middle" fontSize={10} className="svg-muted" fontFamily="var(--font-mono)">
            len {L}
          </text>
        ))}
        {s.link.map((l, v) => {
          if (v === 0 || l < 0) return null;
          const r: Role = v === s.hotLink ? 'dang-xet' : 'chua-xet';
          const g = curve(at(v), at(l), false);
          return <path key={`l${v}`} d={g.d} className={`re re-${r}`} fill="none" strokeDasharray="4 4" opacity={r === 'chua-xet' ? 0.45 : 1} markerEnd={`url(#${uid}-${r})`} />;
        })}
        {s.trans.map((t) => {
          const r: Role = hot.has(`${t.from},${t.c}`) ? 'dang-xet' : 'chua-xet';
          const g = curve(at(t.from), at(t.to), true);
          return (
            <g key={`t${t.from}${t.c}`}>
              <path d={g.d} className={`re re-${r}`} fill="none" markerEnd={`url(#${uid}-${r})`} />
              <text x={g.lx} y={g.ly + 4} textAnchor="middle" fontSize={11} fontWeight={700} className="rt" style={{ paintOrder: 'stroke', stroke: 'var(--c-paper)', strokeWidth: 4 }}>
                {t.c}
              </text>
            </g>
          );
        })}
        {s.len.map((_, v) => {
          const p = at(v);
          const label = v === 0 ? '∅' : s.longest[v];
          return (
            <g key={`v${v}`}>
              <RoleBox
                x={p.x - NW / 2}
                y={p.y - NH / 2}
                w={NW}
                h={NH}
                rx={12}
                role={role(v)}
                text={label}
                sub={s.cnt && v > 0 ? `×${s.cnt[v]}` : undefined}
                fontSize={label.length > 5 ? 9 : 12}
              />
              <text x={p.x + NW / 2} y={p.y + NH / 2 + 11} textAnchor="end" fontSize={9} className="svg-muted" fontFamily="var(--font-mono)">
                {`#${v}`}
              </text>
            </g>
          );
        })}
      </svg>
      <div className="flex flex-wrap items-center gap-1 font-mono text-sm">
        <span className="mr-1 text-muted">s:</span>
        {[...s.s].map((c, i) => (
          <span key={i} className={`inline-block w-6 rounded border text-center ${i === s.added - 1 && step.anchor !== 'dem' && step.anchor !== 'tra' && step.anchor !== 'in' ? 'border-2 font-bold' : i < s.added ? '' : 'opacity-40'}`}>
            {c}
          </span>
        ))}
      </div>
      <table className="text-left font-mono text-xs">
        <thead className="text-muted">
          <tr>
            <th className="pr-4">truy vấn</th>
            <th>số lần</th>
          </tr>
        </thead>
        <tbody>
          {s.qs.map((w, k) => (
            <tr key={k}>
              <td className="pr-4">{w}</td>
              <td>{s.ans[k] ?? '?'}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="text-xs text-muted">Nhãn trạng thái là xâu dài nhất của lớp; hàng dưới là các bản sao (clone). Mũi tên liền: cạnh chuyển (chữ cái). Mũi tên nét đứt: liên kết hậu tố. ×c: số lần xuất hiện sau khi cộng dồn.</p>
    </div>
  );
}

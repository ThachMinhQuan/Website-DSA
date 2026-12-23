import { useId } from 'react';
import type { ViewProps } from '../../components/sim-types';
import type { Role } from '../../engine/types';
import { GridView } from '../../renderers/GridView';
import { ArrowMarkers, RoleBox } from '../../renderers/RoleBox';
import type { E19Edge, E19Input, E19State } from './trace';

const show = (x: number | null) => (x === null ? '−∞' : String(x));

/** Sơ đồ ba trạng thái và năm cạnh chuyển. */
function Diagram({ s }: { s: E19State }) {
  const uid = useId().replace(/:/g, '');
  // trạng thái chưa tới lượt cập nhật trong ngày đang tính thì vẫn hiện giá trị hôm qua
  const at = (a: (number | null)[], stale: boolean) => (a.length ? a[a.length - (stale && a.length > 1 ? 2 : 1)] : null);
  const vals = {
    hold: at(s.hold, false),
    sold: at(s.sold, s.cell === 'hold'),
    rest: at(s.rest, s.cell === 'hold' || s.cell === 'sold'),
  };
  const role = (e: E19Edge): Role => (s.used === e ? 'dang-xet' : s.other === e ? 'so-sanh' : 'chua-xet');
  const nodeRole = (c: string): Role => (s.cell === c ? 'dang-xet' : 'chua-xet');
  const edges: { id: E19Edge; d: string; lx: number; ly: number; label: string }[] = [
    { id: 'mua', d: 'M 150 112 L 262 62', lx: 196, ly: 76, label: 'mua −giá' },
    { id: 'ban', d: 'M 320 84 L 320 160', lx: 352, ly: 126, label: 'bán +giá' },
    { id: 'nghi', d: 'M 262 186 L 150 140', lx: 196, ly: 184, label: 'nghỉ 1 ngày' },
    { id: 'giu', d: 'M 300 40 C 290 0, 350 0, 340 40', lx: 320, ly: 10, label: 'giữ' },
    { id: 'cho', d: 'M 40 112 C 0 100, 0 150, 40 140', lx: 14, ly: 96, label: 'chờ' },
  ];
  return (
    <svg viewBox="0 0 420 220" width="100%" style={{ maxWidth: 460 }} role="img" aria-label="Sơ đồ trạng thái">
      <ArrowMarkers prefix={uid} />
      {edges.map((e) => (
        <g key={e.id}>
          <path d={e.d} fill="none" className={`re re-${role(e.id)} anim`} markerEnd={`url(#${uid}-${role(e.id)})`} />
          <text x={e.lx} y={e.ly} textAnchor="middle" fontSize={12} className="rt" style={{ paintOrder: 'stroke', stroke: 'var(--c-paper)', strokeWidth: 4 }}>
            {e.label}
          </text>
        </g>
      ))}
      <RoleBox x={40} y={104} w={110} h={44} role={nodeRole('rest')} text="rảnh" sub={show(vals.rest)} fontSize={14} />
      <RoleBox x={262} y={40} w={110} h={44} role={nodeRole('hold')} text="giữ" sub={show(vals.hold)} fontSize={14} />
      <RoleBox x={262} y={160} w={110} h={44} role={nodeRole('sold')} text="vừa bán" sub={show(vals.sold)} fontSize={14} />
    </svg>
  );
}

export function E19View({ step }: ViewProps<E19Input, E19State, undefined>) {
  const s = step.state;
  if (!s.p.length) return <p className="text-sm">{step.message}</p>;
  const cols = s.hold.length;
  const roles = new Map<string, Role>();
  const row = { hold: 1, sold: 2, rest: 3 } as Record<string, number>;
  if (s.cell) roles.set(`${row[s.cell]},${s.day}`, 'dang-xet');
  for (let d = 1; d < cols; d++) if (d < s.day || !s.cell) for (let r = 1; r <= 3; r++) roles.set(`${r},${d}`, roles.get(`${r},${d}`) ?? 'da-chot');
  if (s.cell) roles.set(`0,${s.day}`, 'so-sanh');
  // ngày đang tính: chỉ hiện các ô đã tới lượt (giữ → vừa bán → rảnh)
  const pending = (d: number, after: string[]) => d === s.day && after.includes(s.cell);
  const values = [
    ['', ...s.p.slice(0, cols - 1).map(String)],
    s.hold.map(show),
    s.sold.map((x, d) => (pending(d, ['hold']) ? '' : show(x))),
    s.rest.map((x, d) => (pending(d, ['hold', 'sold']) ? '' : show(x))),
  ];
  return (
    <div className="space-y-3">
      <Diagram s={s} />
      <GridView values={values} roles={roles} rowHeaders={['giá', 'giữ', 'vừa bán', 'rảnh']} colHeaders={Array.from({ length: cols }, (_, d) => (d === 0 ? 'đầu' : String(d)))} cellW={40} cellH={30} title="Giá trị từng trạng thái cuối mỗi ngày" />
      {s.plan.length > 0 && <p className="text-sm">Kế hoạch: {s.plan.join(' → ')}</p>}
    </div>
  );
}

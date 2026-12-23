import type { ViewProps } from '../../components/sim-types';
import type { Role } from '../../engine/types';
import { GridView } from '../../renderers/GridView';
import { members, type A14Input, type A14State } from './trace';

const LAYOUT: Record<number, { cx: number; cy: number; lx: number; ly: number }[]> = {
  1: [{ cx: 160, cy: 100, lx: 160, ly: 26 }],
  2: [
    { cx: 125, cy: 100, lx: 80, ly: 32 },
    { cx: 195, cy: 100, lx: 240, ly: 32 },
  ],
  3: [
    { cx: 128, cy: 84, lx: 62, ly: 28 },
    { cx: 192, cy: 84, lx: 258, ly: 28 },
    { cx: 160, cy: 140, lx: 160, ly: 210 },
  ],
};

function Venn({ s }: { s: A14State }) {
  const k = s.a.length;
  const pos = LAYOUT[k];
  if (!pos) return null;
  const sel = new Set(members(s.mask, k));
  const r = k === 3 ? 58 : 64;
  return (
    <svg viewBox="0 0 320 222" width="100%" style={{ maxWidth: 380 }} role="img" aria-label="Biểu đồ Venn, các vòng của tập con đang xét được tô đậm">
      <rect x={6} y={6} width={308} height={210} rx={8} className="svg-zone svg-ink-stroke" strokeWidth={1} />
      <text x={14} y={208} fontSize={11} className="svg-muted">
        [1, {s.N}]
      </text>
      {pos.map((p, i) => (
        <circle
          key={i}
          cx={p.cx}
          cy={p.cy}
          r={r}
          style={{ fill: 'var(--color-accent)', fillOpacity: sel.has(i) ? 0.22 : 0.03 }}
          className={sel.has(i) ? 'svg-accent-stroke' : 'svg-ink-stroke'}
          strokeWidth={sel.has(i) ? 2.5 : 1}
        />
      ))}
      {pos.map((p, i) => (
        <text key={i} x={p.lx} y={p.ly} textAnchor="middle" fontSize={13} className={sel.has(i) ? 'svg-accent' : 'svg-ink'} fontFamily="var(--font-mono)">
          bội của {s.a[i]}
        </text>
      ))}
    </svg>
  );
}

export function A14View({ step }: ViewProps<A14Input, A14State, undefined>) {
  const s = step.state;
  const k = s.a.length;
  const rows = s.rows.slice(-16);
  const values = rows.map((r) => [r.mask.toString(2).padStart(k, '0'), members(r.mask, k).map((i) => s.a[i]).join(','), r.l, r.cnt, r.sign]);
  const roles = new Map<string, Role>();
  rows.forEach((r, i) => {
    const cur = r.mask === s.mask;
    for (let c = 0; c < 5; c++) roles.set(`${i},${c}`, cur ? 'dang-xet' : r.l === '> N' ? 'loai' : 'da-chot');
  });
  const big = Math.max(4, ...values.flat().map((v) => v.length));
  return (
    <div className="grid gap-3">
      <div>
        <Venn s={s} />
        <p className="font-mono text-[0.95rem] mt-1">
          ans = <b>{s.ans}</b>
        </p>
      </div>
      <div className="max-w-[34rem]">
        {values.length > 0 ? (
          <GridView
            values={values}
            roles={roles}
            colHeaders={['mask', 'S', 'BCNN', 'N / BCNN', 'dấu']}
            cellW={Math.min(150, big * 8.5 + 16)}
            cellH={28}
            title="Các tập con đã xét: mặt nạ, các số trong tập, BCNN, số bội trong [1, N] và dấu"
          />
        ) : (
          <p className="text-sm text-muted">Bảng các tập con sẽ hiện ở đây.</p>
        )}
        {s.rows.length > 16 && <p className="text-xs text-muted mt-1">Chỉ hiện 16 tập con gần nhất.</p>}
      </div>
    </div>
  );
}

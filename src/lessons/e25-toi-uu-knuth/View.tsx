import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import type { Role } from '../../engine/types';
import { GridView } from '../../renderers/GridView';
import type { E25Input, E25State } from './trace';

const SW = 480;
const SH = 70;
const SP = 20;

function Stick({ s }: { s: E25State }) {
  const L = s.x[s.x.length - 1];
  const px = (v: number) => SP + ((SW - 2 * SP) * v) / L;
  const y = 22;
  const h = 16;
  return (
    <svg viewBox={`0 0 ${SW} ${SH}`} className="w-full max-w-[520px]" role="img" aria-label="Thanh gỗ và các điểm cắt">
      <rect x={px(0)} y={y} width={px(L) - px(0)} height={h} rx={3} fill="var(--r-chua-xet-f)" stroke="var(--r-chua-xet-s)" />
      {s.i >= 0 && s.j >= 0 && (
        <rect x={px(s.x[s.i])} y={y} width={px(s.x[s.j]) - px(s.x[s.i])} height={h} rx={3} fill="var(--r-dang-xet-f)" stroke="var(--r-dang-xet-s)" strokeWidth={2} />
      )}
      {s.x.map((v, t) => {
        const role: Role | undefined = t === s.k ? 'so-sanh' : t === s.bestK ? 'ket-qua' : undefined;
        return (
          <g key={t}>
            <line x1={px(v)} x2={px(v)} y1={y - 6} y2={y + h + 6} stroke={role ? `var(--r-${role}-s)` : 'currentColor'} strokeOpacity={role ? 1 : 0.5} strokeWidth={role ? 3 : 1.2} />
            <text x={px(v)} y={y - 9} textAnchor="middle" fontSize={11} fill="currentColor">
              {t}
            </text>
            <text x={px(v)} y={y + h + 18} textAnchor="middle" fontSize={10} fill="currentColor" opacity={0.65}>
              {v}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function E25View({ step }: ViewProps<E25Input, E25State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  if (!s.x.length) return <p className="text-sm">{step.message}</p>;
  const n = s.x.length;
  const idx = Array.from({ length: n }, (_, t) => t);
  const show = (v: number | null) => (v === null ? '' : String(v));
  const dRoles = new Map<string, Role>();
  const oRoles = new Map<string, Role>();
  for (const r of idx)
    for (const c of idx) {
      const a = rm.get(`d:${r},${c}`);
      if (a) dRoles.set(`${r},${c}`, a);
      else if (c <= r) dRoles.set(`${r},${c}`, 'loai');
      const b = rm.get(`o:${r},${c}`);
      if (b) oRoles.set(`${r},${c}`, b);
      else if (c < r + 2) oRoles.set(`${r},${c}`, 'loai');
    }
  const arrows: { from: [number, number]; to: [number, number]; role?: Role }[] = [];
  if (s.k >= 0) {
    arrows.push({ from: [s.i, s.k], to: [s.i, s.j], role: 'so-sanh' });
    arrows.push({ from: [s.k, s.j], to: [s.i, s.j], role: 'so-sanh' });
  }
  const big = Math.max(...s.dp.flat().map((v) => show(v).length), 1);
  return (
    <div className="space-y-3">
      <Stick s={s} />
      <p className="text-sm text-muted">Số trên vạch: chỉ số điểm; số dưới: vị trí. Khúc tô đậm là đoạn (i, j) đang tính, vạch gạch là chỗ cắt k đang thử.</p>
      <div className="flex flex-wrap gap-4 items-start">
        <GridView
          values={idx.map((r) => idx.map((c) => (c < r ? '' : show(s.dp[r][c]))))}
          roles={dRoles}
          arrows={arrows}
          rowHeaders={idx.map(String)}
          colHeaders={idx.map(String)}
          corner="i\j"
          cellW={Math.max(30, big * 9 + 10)}
          cellH={28}
          title="dp(i, j): chi phí cắt hết khúc từ điểm i tới điểm j"
        />
        <GridView
          values={idx.map((r) => idx.map((c) => show(s.opt[r][c])))}
          roles={oRoles}
          rowHeaders={idx.map(String)}
          colHeaders={idx.map(String)}
          corner="i\j"
          cellW={28}
          cellH={28}
          title="opt(i, j): chỗ cắt đầu tiên tốt nhất"
        />
      </div>
      <p className="text-sm text-muted">Bảng trái: dp(i, j). Bảng phải: opt(i, j); hai ô gạch là opt(i, j − 1) và opt(i + 1, j), chặn khoảng thử k.</p>
    </div>
  );
}

import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import type { Role } from '../../engine/types';
import { ArrayView } from '../../renderers/ArrayView';
import { GridView } from '../../renderers/GridView';
import type { E23Input, E23Line, E23State } from './trace';

const W = 480;
const H = 260;
const PAD = 28;

function Plot({ s, rm }: { s: E23State; rm: Map<string, Role> }) {
  const xMax = Math.max(1, s.P[s.P.length - 1]);
  const at = (l: E23Line, x: number) => l.m * x + l.b;
  // thang y cố định: bao dưới nằm giữa env(xMax) và 0
  const low = Math.min(...s.all.map((l) => at(l, xMax)));
  const yMin = low * 1.08;
  const yMax = -low * 0.12;
  const sx = (x: number) => PAD + ((W - 2 * PAD) * x) / xMax;
  const sy = (y: number) => H - PAD - ((H - 2 * PAD) * (y - yMin)) / (yMax - yMin);
  const hull = new Set(s.hull);
  const lines = s.all.slice(0, s.added);
  const roleOf = (j: number): Role | undefined => rm.get(`l:${j}`) ?? (hull.has(j) ? 'so-sanh' : 'loai');
  // bao dưới của các đường đang trong deque, lấy mẫu dày
  const pts: string[] = [];
  if (s.hull.length) {
    for (let k = 0; k <= 120; k++) {
      const x = (xMax * k) / 120;
      const y = Math.min(...s.hull.map((j) => at(s.all[j], x)));
      pts.push(`${sx(x).toFixed(1)},${sy(y).toFixed(1)}`);
    }
  }
  const qx = s.P[s.i];
  const uid = 'e23plot';
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-[520px]" role="img" aria-label="Các đường thẳng và bao dưới">
      <defs>
        <clipPath id={`${uid}-clip`}>
          <rect x={PAD} y={PAD} width={W - 2 * PAD} height={H - 2 * PAD} />
        </clipPath>
      </defs>
      <rect x={PAD} y={PAD} width={W - 2 * PAD} height={H - 2 * PAD} fill="none" stroke="currentColor" strokeOpacity={0.25} />
      <line x1={PAD} x2={W - PAD} y1={sy(0)} y2={sy(0)} stroke="currentColor" strokeOpacity={0.35} strokeDasharray="2 3" />
      <g clipPath={`url(#${uid}-clip)`}>
        {lines.map((l, j) => {
          const r = roleOf(j);
          return (
            <line
              key={j}
              x1={sx(0)}
              y1={sy(at(l, 0))}
              x2={sx(xMax)}
              y2={sy(at(l, xMax))}
              stroke={`var(--r-${r ?? 'chua-xet'}-s)`}
              strokeWidth={r === 'ket-qua' || r === 'dang-xet' ? 2.6 : 1.4}
              strokeOpacity={r === 'loai' ? 0.35 : 0.9}
              strokeDasharray={r === 'loai' ? '4 4' : undefined}
            />
          );
        })}
        {pts.length > 0 && <polyline points={pts.join(' ')} fill="none" stroke="currentColor" strokeWidth={3.2} strokeOpacity={0.55} />}
        {s.i > 0 && <line x1={sx(qx)} x2={sx(qx)} y1={PAD} y2={H - PAD} stroke="var(--r-dang-xet-s)" strokeDasharray="5 4" strokeWidth={1.5} />}
      </g>
      {s.i > 0 && (
        <text x={sx(qx)} y={H - 8} textAnchor="middle" fontSize={12} fill="currentColor">
          x = {qx}
        </text>
      )}
      <text x={PAD} y={H - 8} fontSize={11} fill="currentColor" opacity={0.6}>
        0
      </text>
      <text x={W - PAD} y={H - 8} textAnchor="end" fontSize={11} fill="currentColor" opacity={0.6}>
        {xMax}
      </text>
      {lines.map((l, j) => {
        // nhãn tên đường ở chỗ đường đi vào khung: mép trên (đường dốc) hoặc mép trái
        if (!hull.has(j) && !rm.get(`l:${j}`)) return null;
        if (j === 0) return null;
        let lx: number;
        let ly: number;
        if (l.b > yMax) {
          lx = sx((yMax - l.b) / l.m) + 4;
          ly = PAD - 4;
        } else {
          lx = PAD + 4;
          ly = sy(l.b) - 4;
        }
        return (
          <text key={`t${j}`} x={lx} y={ly} textAnchor="start" fontSize={11} fill={`var(--r-${roleOf(j) ?? 'chua-xet'}-s)`} fontWeight={600}>
            d{j}
          </text>
        );
      })}
    </svg>
  );
}

export function E23View({ step }: ViewProps<E23Input, E23State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  if (!s.P.length) return <p className="text-sm">{step.message}</p>;
  const n = s.P.length - 1;
  const cols = Array.from({ length: n + 1 }, (_, t) => t);
  const roles = new Map<string, Role>();
  cols.forEach((t) => {
    const r = rm.get(`l:${t}`);
    if (r) roles.set(`1,${t}`, r);
    if (t === s.i && step.anchor !== 'in-kq') roles.set(`0,${t}`, 'dang-xet');
  });
  const big = Math.max(...s.dp.map((v) => (v === null ? 1 : String(v).length)), ...s.P.map((v) => String(v).length));
  return (
    <div className="space-y-3">
      <Plot s={s} rm={rm} />
      <p className="text-sm text-muted">
        Đường dj: y = −2·P[j]·x + dp[j] + P[j]². Nét xám đậm là bao dưới của các đường còn trong deque; nét đứt mờ là đường đã bỏ; vạch đứt dọc là x = P[i].
      </p>
      <GridView
        values={[cols.map((t) => String(s.P[t])), cols.map((t) => (s.dp[t] === null ? '' : String(s.dp[t])))]}
        roles={roles}
        rowHeaders={['P', 'dp']}
        colHeaders={cols.map(String)}
        cellW={Math.max(34, big * 9 + 12)}
        cellH={30}
        title="Tổng tiền tố P và dp"
      />
      {s.hull.length > 0 && (
        <ArrayView
          values={s.hull.map((j) => `d${j}`)}
          roles={s.hull.map((j) => rm.get(`l:${j}`))}
          indexLabel={(p) => `m=${s.all[s.hull[p]]?.m ?? ''}`}
          pointers={[{ index: 0, label: 'đầu' }]}
          cell={46}
          maxScale={1.1}
          title="Deque các đường trên bao dưới"
        />
      )}
    </div>
  );
}

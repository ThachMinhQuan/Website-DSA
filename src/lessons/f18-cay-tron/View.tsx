import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import type { Role } from '../../engine/types';
import { RoleBox } from '../../renderers/RoleBox';
import { countLE, type F18Input, type F18State } from './trace';

const CW = 36;
const RH = 44;
const X0 = 70;

export function F18View({ step }: ViewProps<F18Input, F18State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  if (!s.n) return <p className="text-sm">{step.message}</p>;
  const { size, n } = s;
  const levels = Math.log2(size) + 1;
  const W = X0 + size * CW + 12;
  const H = levels * RH + 24;
  const boxes = [];
  // nút k ở tầng d (gốc tầng 0) phủ các ô [first, first + w); vẽ dãy đã sắp của nó bên trong
  for (let k = 1; k < 2 * size; k++) {
    const d = Math.floor(Math.log2(k));
    const w = size >> d;
    const first = (k - (1 << d)) * w;
    if (first >= n) continue;
    const role = rm.get(`n:${k}`);
    const y = 8 + d * RH;
    const c = s.k !== null && role ? countLE(s.t[k], s.k) : -1;
    boxes.push(
      <g key={k}>
        <rect x={X0 + first * CW + 1} y={y - 3} width={w * CW - 2} height={CW + 6} rx={7} fill="none" stroke={role ? `var(--r-${role}-s)` : 'currentColor'} strokeOpacity={role ? 1 : 0.25} strokeWidth={role ? 2.5 : 1} />
        {s.t[k].map((v, j) => {
          const cellRole: Role | undefined = c >= 0 ? (j < c ? 'ket-qua' : 'loai') : role === 'ket-qua' ? 'da-chot' : undefined;
          return <RoleBox key={j} x={X0 + (first + j) * CW + 4} y={y} w={CW - 8} h={CW} role={cellRole} text={v} fontSize={String(v).length > 3 ? 10 : 13} />;
        })}
      </g>,
    );
  }
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-1.5 text-sm">
        {s.qs.map(([l, r, k], i) => (
          <span
            key={i}
            className="rounded border px-1.5 py-0.5 font-mono"
            style={i === s.cur ? { background: 'var(--r-dang-xet-f)', borderColor: 'var(--r-dang-xet-s)' } : i < s.cur ? { opacity: 0.5 } : undefined}
          >
            [{l},{r}] ≤ {k}
          </span>
        ))}
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" style={{ maxWidth: W * 1.3 }} role="img" aria-label="Cây trộn: mỗi tầng là các dãy đã sắp">
        {Array.from({ length: levels }, (_, d) => (
          <text key={d} x={4} y={8 + d * RH + CW / 2 + 4} fontSize={11} className="svg-muted">
            {d === 0 ? 'gốc' : d === levels - 1 ? 'lá' : `tầng ${d}`}
          </text>
        ))}
        {boxes}
        {Array.from({ length: n }, (_, i) => (
          <text key={i} x={X0 + i * CW + CW / 2} y={H - 4} textAnchor="middle" fontSize={11} className="svg-muted">
            {i + 1}
          </text>
        ))}
      </svg>
      <p className="text-sm">
        {s.k !== null && (
          <>
            <span className="text-muted">Đang đếm: </span>
            <span className="font-mono">{s.cnt}</span>
            <span className="text-muted"> · </span>
          </>
        )}
        <span className="text-muted">Đã in: </span>
        <span className="font-mono">{s.out.length ? s.out.join(' | ') : 'chưa có'}</span>
      </p>
    </div>
  );
}

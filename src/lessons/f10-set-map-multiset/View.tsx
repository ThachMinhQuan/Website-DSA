import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import { ArrayView } from '../../renderers/ArrayView';
import { RoleBox } from '../../renderers/RoleBox';
import type { F10Input, F10State } from './trace';

const CW = 50;
const BH = 18;
const SHOW = 6;
const X0 = 12;
const BASE = SHOW * BH + 34;

export function F10View({ step }: ViewProps<F10Input, F10State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  if (!s.ops.length) return <p className="text-sm">{step.message}</p>;
  const cnt = new Map(s.keys.map((k, i) => [k, s.counts[i]]));
  const cols = Math.max(1, s.slots.length);
  const W = X0 * 2 + cols * CW;
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-1.5 text-sm">
        {s.ops.map((o, i) => (
          <span
            key={i}
            className="rounded border px-1.5 py-0.5 font-mono"
            style={i === s.cur ? { background: 'var(--r-dang-xet-f)', borderColor: 'var(--r-dang-xet-s)' } : i < s.cur ? { opacity: 0.5 } : undefined}
          >
            {['nhập', 'xuất', '≥', 'đếm'][o.t - 1]} {o.x}
          </span>
        ))}
      </div>
      <svg viewBox={`0 0 ${W} ${BASE + 24}`} className="w-full" style={{ maxWidth: W * 1.4 }} role="img" aria-label="Các chồng thùng theo khối lượng">
        {s.slots.map((k, i) => {
          const c = cnt.get(k) ?? 0;
          const role = rm.get(`k:${k}`);
          const x = X0 + i * CW;
          const shown = Math.min(c, SHOW);
          return (
            <g key={k} opacity={c || role ? 1 : 0.35}>
              {Array.from({ length: shown }, (_, j) => (
                <RoleBox key={j} x={x + 6} y={BASE - (j + 1) * BH} w={CW - 12} h={BH - 3} rx={2} role={role ?? 'chua-xet'} text={j === shown - 1 && c > SHOW ? `×${c}` : ''} fontSize={10} />
              ))}
              {c === 0 && <rect x={x + 6} y={BASE - BH} width={CW - 12} height={BH - 3} rx={2} fill="none" stroke="currentColor" strokeDasharray="3 3" strokeOpacity={0.5} />}
              <text x={x + CW / 2} y={BASE - shown * BH - 6} textAnchor="middle" fontSize={11} fill="currentColor">
                {c || ''}
              </text>
              <text x={x + CW / 2} y={BASE + 16} textAnchor="middle" fontSize={12} fill="currentColor" fontWeight={600}>
                {k}
              </text>
            </g>
          );
        })}
        {s.probe !== null && (
          <g>
            <line x1={X0 + (s.probe + 0.5) * CW} x2={X0 + (s.probe + 0.5) * CW} y1={10} y2={BASE + 2} stroke="var(--r-dang-xet-s)" strokeWidth={2} strokeDasharray="5 4" />
            <text x={X0 + (s.probe + 0.5) * CW} y={10} dy={-1} textAnchor="middle" fontSize={11} fill="var(--r-dang-xet-s)" fontWeight={700}>
              x
            </text>
          </g>
        )}
        <line x1={X0} x2={W - X0} y1={BASE} y2={BASE} stroke="currentColor" strokeOpacity={0.5} />
      </svg>
      {s.keys.length ? (
        <ArrayView
          values={s.keys.map((k, i) => `${k}:${s.counts[i]}`)}
          roles={s.keys.map((k) => rm.get(`k:${k}`))}
          cell={56}
          maxScale={1.1}
          title="map<khối lượng, số thùng>: khoá luôn sắp tăng"
        />
      ) : (
        <p className="text-sm">map rỗng.</p>
      )}
      <p className="text-sm">
        <span className="text-muted">Tổng số thùng: </span>
        <span className="font-mono">{s.total}</span>
        <span className="text-muted"> · Đã in: </span>
        <span className="font-mono">{s.out.length ? s.out.join(' | ') : 'chưa có'}</span>
      </p>
    </div>
  );
}

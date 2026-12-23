import type { ViewProps } from '../../components/sim-types';
import type { Role } from '../../engine/types';
import { ArrayView } from '../../renderers/ArrayView';
import type { E27Input, E27State } from './trace';

const W = 520;
const H = 230;
const L = 52;
const R = 16;
const T = 16;
const B = 34;

function Chart({ s }: { s: E27State }) {
  const kmax = s.f.length - 1;
  const fin = s.f.filter(Number.isFinite);
  const ymin = Math.min(0, ...fin);
  const ymax = Math.max(1, ...fin);
  const X = (k: number) => L + (kmax ? (k / kmax) * (W - L - R) : (W - L - R) / 2);
  const Y = (v: number) => T + (1 - (v - ymin) / (ymax - ymin || 1)) * (H - T - B);
  const line = s.lam !== null ? { x1: X(0), y1: Y(s.g), x2: X(kmax), y2: Y(s.g + s.lam * kmax) } : null;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ maxWidth: W * 1.3 }} role="img" aria-label="Đường cong f(k) và đường thẳng độ dốc λ">
      <defs>
        <clipPath id="e27-plot">
          <rect x={L} y={T - 4} width={W - L - R} height={H - T - B + 8} />
        </clipPath>
      </defs>
      <line x1={L} y1={H - B} x2={W - R} y2={H - B} stroke="currentColor" opacity={0.4} />
      <line x1={L} y1={T} x2={L} y2={H - B} stroke="currentColor" opacity={0.4} />
      {s.f.map((_, k) => (
        <text key={`x${k}`} x={X(k)} y={H - B + 15} textAnchor="middle" fontSize={11} className="svg-muted" fontFamily="var(--font-mono)">
          {k}
        </text>
      ))}
      <text x={W - R} y={H - 4} textAnchor="end" fontSize={11} className="svg-muted">
        k (số quầy)
      </text>
      <text x={L - 6} y={Y(ymax) + 4} textAnchor="end" fontSize={10} className="svg-muted" fontFamily="var(--font-mono)">
        {ymax}
      </text>
      <text x={L - 6} y={Y(ymin) + 4} textAnchor="end" fontSize={10} className="svg-muted" fontFamily="var(--font-mono)">
        {ymin}
      </text>
      <line x1={X(s.K)} y1={T} x2={X(s.K)} y2={H - B} stroke="currentColor" strokeDasharray="3 4" opacity={0.5} />
      <text x={X(s.K) + 4} y={T + 10} fontSize={11} fill="currentColor">
        K = {s.K}
      </text>
      <polyline points={s.f.map((v, k) => `${X(k)},${Y(v)}`).join(' ')} fill="none" stroke="currentColor" strokeWidth={1.5} opacity={0.6} />
      {line && <line {...line} className="re re-dang-xet" strokeWidth={2.5} clipPath="url(#e27-plot)" />}
      {s.f.map((v, k) => {
        const touch = s.lam !== null && v - s.lam * k === s.g;
        return <circle key={k} cx={X(k)} cy={Y(v)} r={touch ? 6 : 4} className={touch ? 'rb rb-ket-qua' : 'rb rb-chua-xet'} />;
      })}
    </svg>
  );
}

export function E27View({ step }: ViewProps<E27Input, E27State, undefined>) {
  const s = step.state;
  if (!s.a.length) return <p className="text-sm">{step.message}</p>;
  const roles: (Role | undefined)[] = s.a.map((_, i) => (s.chosen[i] ? 'ket-qua' : undefined));
  return (
    <div className="space-y-3">
      <Chart s={s} />
      <ArrayView values={s.a} roles={roles} cell={40} title={s.lam === null ? 'Lợi nhuận a[i]' : `Các quầy được mở khi phí λ = ${s.lam}`} />
      <div className="grid gap-2 text-sm sm:grid-cols-3">
        <div>
          <span className="text-muted">Khoảng λ: </span>
          <span className="font-mono font-bold">
            [{s.lo}, {s.hi}]
          </span>
        </div>
        <div>
          <span className="text-muted">λ thử: </span>
          <span className="font-mono font-bold">{s.lam ?? '–'}</span>
        </div>
        <div>
          <span className="text-muted">g, c: </span>
          <span className="font-mono font-bold">{s.lam === null ? '–' : `${s.g}, ${s.c}`}</span>
        </div>
      </div>
      <p className="text-xs text-muted">Chấm: f(k) = lợi lớn nhất khi mở đúng k quầy (chỉ vẽ để minh hoạ, thuật toán không tính). Đường xanh: độ dốc λ, chạm đường cong ở chấm đỏ = số quầy mà phí λ chọn.</p>
    </div>
  );
}

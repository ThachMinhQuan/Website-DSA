import type { ViewProps } from '../../components/sim-types';
import { costAt, type B8Input, type B8State } from './trace';

/** Đồ thị f(x) trên [min p, max p]: đường nhạt là toàn bộ hàm (minh họa), chấm đậm là các điểm đã tính. */
export function B8View({ step }: ViewProps<B8Input, B8State, undefined>) {
  const s = step.state;
  const xs = Array.from({ length: s.right - s.left + 1 }, (_, i) => s.left + i);
  const fs = xs.map((x) => costAt(s.p, s.w, x));
  const fmax = Math.max(...fs);
  const fmin = Math.min(...fs);
  const range = Math.max(1, fmax - fmin);
  const W = 560;
  const H = 230;
  const L = 46;
  const B = 30;
  const top = 14;
  const span = Math.max(1, s.right - s.left);
  const X = (x: number) => L + ((x - s.left) / span) * (W - L - 14);
  const Y = (v: number) => top + 6 + (1 - (v - fmin) / range) * (H - top - B - 12);
  const path = xs.map((x, i) => `${i ? 'L' : 'M'}${X(x)},${Y(fs[i])}`).join(' ');
  const evalSet = new Map(s.evaluated);
  return (
    <div className="grid gap-2">
      <svg viewBox={`0 0 ${W} ${H + 34}`} width="100%" style={{ maxWidth: 640 }} role="img" aria-label="Đồ thị hàm chi phí f(x) và khoảng tìm kiếm">
        {/* phần đã bỏ */}
        {s.lo > s.left && <rect x={L} y={top} width={X(s.lo) - L - 3} height={H - top - B} className="svg-zone" opacity={0.9} />}
        {s.hi < s.right && <rect x={X(s.hi) + 3} y={top} width={W - 14 - X(s.hi) - 3} height={H - top - B} className="svg-zone" opacity={0.9} />}
        <line x1={L} y1={H - B} x2={W - 10} y2={H - B} className="svg-ink-stroke" strokeWidth={1} />
        <line x1={L} y1={top} x2={L} y2={H - B} className="svg-ink-stroke" strokeWidth={1} />
        <text x={L - 6} y={top + 8} textAnchor="end" fontSize={10} className="svg-muted">
          {fmax}
        </text>
        <text x={L - 6} y={H - B - 4} textAnchor="end" fontSize={10} className="svg-muted">
          {fmin}
        </text>
        <path d={path} fill="none" className="svg-line" strokeWidth={1.5} strokeDasharray="4 3" />
        {[...evalSet.entries()].map(([x, v]) => (
          <circle key={x} cx={X(x)} cy={Y(v)} r={4} className="mk-da-chot" />
        ))}
        {s.m1 !== null && <circle cx={X(s.m1)} cy={Y(costAt(s.p, s.w, s.m1))} r={6.5} className="mk-dang-xet" />}
        {s.m2 !== null && <circle cx={X(s.m2)} cy={Y(costAt(s.p, s.w, s.m2))} r={6.5} className="mk-so-sanh" />}
        {s.bestX !== null && s.done && <circle cx={X(s.bestX)} cy={Y(costAt(s.p, s.w, s.bestX))} r={7} className="mk-ket-qua" />}
        {/* trục x: các điểm p_i với trọng số */}
        {s.p.map((x, i) => (
          <g key={i}>
            <rect x={X(x) - 3} y={H - B + 4} width={6} height={4 + s.w[i] * 2.2} className="svg-accent" rx={1} />
          </g>
        ))}
        {[
          [s.lo, 'lo'],
          [s.hi, 'hi'],
          ...(s.m1 !== null ? [[s.m1, 'm1']] : []),
          ...(s.m2 !== null ? [[s.m2, 'm2']] : []),
        ].map(([x, lab], k) => (
          <text key={k} x={X(x as number)} y={H + 22 + (k % 2) * 11} textAnchor="middle" fontSize={11} className="svg-ink" fontFamily="var(--font-mono)">
            {lab}={x}
          </text>
        ))}
      </svg>
      <p className="text-sm text-muted">
        Đường nét đứt là toàn bộ f(x) (chỉ để minh họa); chấm là các điểm thuật toán đã tính. Vạch dưới trục là các điểm p_i, cao theo trọng số. Vùng tô nền là phần đã bỏ.
      </p>
    </div>
  );
}

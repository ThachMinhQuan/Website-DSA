import type { ViewProps } from '../../components/sim-types';
import type { E28Input, E28State } from './trace';

const W = 540;
const H = 250;
const PL = 46;
const PR = 14;
const PT = 14;
const PB = 62;

export function E28View({ step }: ViewProps<E28Input, E28State, undefined>) {
  const s = step.state;
  if (!s.a.length) return <p className="text-sm">{step.message}</p>;
  const f = (x: number) => s.ans + s.L.reduce((t, l) => t + Math.max(0, l - x), 0) + s.R.reduce((t, r) => t + Math.max(0, x - r), 0);
  const pts = [...s.L, ...s.R, ...s.a];
  const xmin = Math.min(...pts) - 3;
  const xmax = Math.max(...pts) + 3;
  const xs = [...new Set([xmin, xmax, ...s.L, ...s.R])].sort((p, q) => p - q);
  const ys = xs.map(f);
  const ymax = Math.max(...ys, s.ans + 1);
  const ymin = Math.min(0, s.ans);
  const X = (x: number) => PL + ((x - xmin) / (xmax - xmin || 1)) * (W - PL - PR);
  const Y = (y: number) => PT + (1 - (y - ymin) / (ymax - ymin || 1)) * (H - PT - PB);
  const lo = s.L.length ? s.L[0] : null;
  const hi = s.R.length ? s.R[0] : null;
  // nhiều điểm gãy trùng nhau thì xếp chồng lên
  const stack = (vals: number[]) => {
    const seen = new Map<number, number>();
    return vals.map((v) => {
      const k = seen.get(v) ?? 0;
      seen.set(v, k + 1);
      return { v, k };
    });
  };
  const axisY = H - PB;
  return (
    <div className="space-y-2">
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ maxWidth: W * 1.3 }} role="img" aria-label="Hàm chi phí f(x) và hai heap điểm gãy">
        <line x1={PL} y1={axisY} x2={W - PR} y2={axisY} stroke="currentColor" opacity={0.4} />
        <line x1={PL} y1={PT} x2={PL} y2={axisY} stroke="currentColor" opacity={0.4} />
        <text x={W - PR} y={PT + 10} textAnchor="end" fontSize={11} className="svg-muted">
          x (vị trí camera)
        </text>
        <text x={PL - 6} y={Y(s.ans) + 4} textAnchor="end" fontSize={11} fill="currentColor" fontFamily="var(--font-mono)">
          {s.ans}
        </text>
        {s.target !== null && (
          <>
            <line x1={X(s.target)} y1={PT} x2={X(s.target)} y2={axisY} className="re re-dang-xet" strokeDasharray="4 4" />
            <text x={X(s.target) + 5} y={PT + 10} textAnchor="start" fontSize={11} fill="currentColor">
              a = {s.target}
            </text>
          </>
        )}
        {s.L.length + s.R.length > 0 && <polyline points={xs.map((x, k) => `${X(x)},${Y(ys[k])}`).join(' ')} fill="none" stroke="currentColor" strokeWidth={2} />}
        {lo !== null && hi !== null && <line x1={X(lo)} y1={Y(s.ans)} x2={X(hi)} y2={Y(s.ans)} className="re re-ket-qua" strokeWidth={5} opacity={0.8} />}
        {stack(s.L).map(({ v, k }, idx) => (
          <circle key={`l${idx}`} cx={X(v)} cy={axisY + 10 + k * 9} r={4} className={v === s.moved ? 'rb rb-so-sanh' : 'rb rb-dang-xet'} />
        ))}
        {stack(s.R).map(({ v, k }, idx) => (
          <rect key={`r${idx}`} x={X(v) - 4} y={axisY + 6 + k * 9} width={8} height={8} className={v === s.moved ? 'rb rb-so-sanh' : 'rb rb-da-chot'} />
        ))}
        {[xmin, ...(lo !== null ? [lo] : []), ...(hi !== null && hi !== lo ? [hi] : []), xmax].map((x, k) => (
          <text key={`t${k}`} x={X(x)} y={H - 6} textAnchor="middle" fontSize={10} className="svg-muted" fontFamily="var(--font-mono)">
            {x}
          </text>
        ))}
      </svg>
      <div className="grid gap-2 text-sm sm:grid-cols-3">
        <div>
          <span className="text-muted">Heap trái: </span>
          <span className="font-mono">{s.L.join(' ') || '∅'}</span>
        </div>
        <div>
          <span className="text-muted">Heap phải: </span>
          <span className="font-mono">{s.R.join(' ') || '∅'}</span>
        </div>
        <div>
          <span className="text-muted">Giá trị nhỏ nhất: </span>
          <span className="font-mono font-bold">{s.ans}</span>
        </div>
      </div>
      <p className="text-xs text-muted">
        Đường đen: f(x) = chi phí nhỏ nhất nếu camera đang ở x. Chấm tròn dưới trục: điểm gãy heap trái (mỗi điểm làm độ dốc bên trái giảm 1); ô vuông: heap phải. Đoạn đậm: đáy, nơi đạt giá trị nhỏ nhất.
      </p>
    </div>
  );
}

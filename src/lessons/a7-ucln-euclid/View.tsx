import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import type { A7Input, A7State } from './trace';

export function A7View({ step }: ViewProps<A7Input, A7State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  const maxSide = Math.max(s.A, s.B);
  const unit = Math.min(520 / maxSide, 34);
  const W = s.A * unit;
  const H = s.B * unit;
  const P = 26;
  const [rx, ry, rw, rh] = s.rest;
  return (
    <div>
      <p className="font-mono text-sm mb-2">
        Hình chữ nhật {s.A} × {s.B}
        {!s.done && s.b > 0 && (
          <span>
            , phần chưa lấp {s.a} × {s.b}
          </span>
        )}
        {s.done && <b> · ƯCLN = {s.a}</b>}
      </p>
      <svg viewBox={`0 0 ${W + 2 * P} ${H + 2 * P}`} width="100%" style={{ maxWidth: Math.max(260, (W + 2 * P) * 1.1) }} role="img" aria-label={`Hình chữ nhật ${s.A} nhân ${s.B} được lấp bằng các hình vuông`}>
        <rect x={P} y={P} width={W} height={H} className="rb rb-chua-xet" rx={2} />
        {!s.done && rw > 0 && rh > 0 && <rect x={P + rx * unit} y={P + ry * unit} width={rw * unit} height={rh * unit} className="svg-zone" />}
        {s.squares.map((q, k) => {
          const role = rm.get(`q:${k}`) ?? 'da-chot';
          const size = q.s * unit;
          return (
            <g key={k} className="anim">
              <rect x={P + q.x * unit + 1} y={P + q.y * unit + 1} width={size - 2} height={size - 2} rx={2} className={`rb rb-${role}`} />
              {size >= 22 && (
                <text x={P + q.x * unit + size / 2} y={P + q.y * unit + size / 2 + 5} textAnchor="middle" fontSize={Math.min(16, size / 2.4)} className="rt">
                  {q.s}
                </text>
              )}
            </g>
          );
        })}
        <text x={P + W / 2} y={P - 8} textAnchor="middle" fontSize={13} className="svg-muted">
          a = {s.A}
        </text>
        <text x={P - 8} y={P + H / 2} textAnchor="middle" fontSize={13} className="svg-muted" transform={`rotate(-90 ${P - 8} ${P + H / 2})`}>
          b = {s.B}
        </text>
      </svg>
      <p className="text-sm text-muted mt-1">Số trong mỗi hình vuông là độ dài cạnh. Vùng tô nhạt là phần chưa lấp.</p>
    </div>
  );
}

import type { ViewProps } from '../../components/sim-types';
import { PlaneView, PSeg } from '../../renderers/PlaneView';
import type { K10Input, K10State } from './trace';

export function K10View({ step }: ViewProps<K10Input, K10State, undefined>) {
  const s = step.state;
  if (!s.r.length) return <p className="text-sm">{step.message}</p>;
  const fit = s.r.flatMap((q) => [
    [q[0], q[1]] as [number, number],
    [q[2], q[3]] as [number, number],
  ]);
  const ys = fit.map((p) => p[1]);
  const y0 = Math.min(...ys);
  const y1 = Math.max(...ys);
  return (
    <div className="space-y-2">
      <PlaneView fit={fit} axes label="Các tấm bạt, đường quét và các dải đã tính">
        {(P) => (
          <>
            {s.strips.map(([a, b, iv], k) =>
              iv.map(([c, d], j) => <rect key={`s${k}-${j}`} x={P.X(a)} y={P.Y(d)} width={P.X(b) - P.X(a)} height={P.Y(c) - P.Y(d)} className="rb rb-da-chot" style={{ fillOpacity: 0.55, strokeWidth: 0.5 }} />),
            )}
            {s.r.map((q, k) => (
              <g key={k}>
                <rect
                  x={P.X(q[0])}
                  y={P.Y(q[3])}
                  width={P.X(q[2]) - P.X(q[0])}
                  height={P.Y(q[1]) - P.Y(q[3])}
                  className={`rb ${s.ev && s.ev[0] === k ? 'rb-so-sanh' : 'rb-chua-xet'}`}
                  style={{ fillOpacity: 0.12 }}
                />
                <text x={P.X(q[0]) + 4} y={P.Y(q[3]) + 13} fontSize={11} fill="currentColor" fontWeight={600}>
                  {k + 1}
                </text>
              </g>
            ))}
            {s.x !== null && (
              <>
                <PSeg P={P} a={[s.x, y0 - 0.5]} b={[s.x, y1 + 0.5]} role="dang-xet" />
                {s.cover.map(([c, d], k) => (
                  <PSeg key={`c${k}`} P={P} a={[s.x!, c]} b={[s.x!, d]} role="ket-qua" />
                ))}
              </>
            )}
          </>
        )}
      </PlaneView>
      <div className="flex flex-wrap gap-x-6 gap-y-1 text-sm">
        <div>
          <span className="text-muted">Độ dài phủ trên đường quét: </span>
          <span className="font-mono">{s.len}</span>
        </div>
        <div>
          <span className="text-muted">Diện tích đã tính: </span>
          <span className="font-mono font-bold">{s.area}</span>
        </div>
      </div>
      <p className="text-xs text-muted">Đường xanh: đường quét. Phần đỏ trên đường quét: các đoạn y đang bị phủ (len ở gốc cây). Ô xanh lá: các dải đã cộng vào diện tích. Tấm viền vàng: tấm của sự kiện vừa xử lý.</p>
    </div>
  );
}

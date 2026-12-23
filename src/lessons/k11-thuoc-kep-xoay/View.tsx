import type { ViewProps } from '../../components/sim-types';
import { PlaneView, PPoint, PPoly, PSeg } from '../../renderers/PlaneView';
import type { K11Input, K11State, Pt } from './trace';

export function K11View({ step }: ViewProps<K11Input, K11State, undefined>) {
  const s = step.state;
  if (!s.pts.length) return <p className="text-sm">{step.message}</p>;
  const { hull, i, j } = s;
  const m = hull.length;
  const xs = s.pts.map((p) => p[0]);
  const ys = s.pts.map((p) => p[1]);
  const span = Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys), 1);
  // hai đường song song: qua cạnh i→i+1 và qua đỉnh j, kéo dài đủ dài (khung tự cắt)
  let lines: [Pt, Pt][] = [];
  if (i >= 0 && j >= 0 && m >= 3) {
    const a = hull[i];
    const b = hull[(i + 1) % m];
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const u: Pt = [((b[0] - a[0]) / L) * span * 0.6, ((b[1] - a[1]) / L) * span * 0.6];
    const c = hull[j];
    lines = [
      [
        [a[0] - u[0], a[1] - u[1]],
        [b[0] + u[0], b[1] + u[1]],
      ],
      [
        [c[0] - u[0] * 1.3, c[1] - u[1] * 1.3],
        [c[0] + u[0] * 1.3, c[1] + u[1] * 1.3],
      ],
    ];
  }
  const fit: Pt[] = [...s.pts];
  return (
    <div className="space-y-2">
      <PlaneView fit={fit} axes={false} label="Bao lồi, cạnh đang xét, điểm đối và cặp xa nhất">
        {(P) => (
          <>
            {m >= 3 && <PPoly P={P} pts={hull} role="da-chot" fillOpacity={0.15} />}
            {lines.map(([a, b], k) => (
              <PSeg key={k} P={P} a={a} b={b} role={k ? 'so-sanh' : 'dang-xet'} />
            ))}
            {i >= 0 && j >= 0 && m >= 3 && (
              <>
                <PSeg P={P} a={hull[i]} b={hull[j]} role="loai" />
                <PSeg P={P} a={hull[(i + 1) % m]} b={hull[j]} role="loai" />
              </>
            )}
            {s.pair && <PSeg P={P} a={s.pair[0]} b={s.pair[1]} role="ket-qua" />}
            {s.pts.map((p, k) => (
              <circle key={`p${k}`} cx={P.X(p[0])} cy={P.Y(p[1])} r={3} className="rb rb-chua-xet" />
            ))}
            {hull.map((p, k) => (
              <PPoint key={`h${k}`} P={P} x={p[0]} y={p[1]} role={k === j ? 'so-sanh' : k === i || k === (i + 1) % m ? 'dang-xet' : 'da-chot'} label={`h${k + 1}`} r={5} />
            ))}
          </>
        )}
      </PlaneView>
      <div className="flex flex-wrap gap-x-6 gap-y-1 text-sm">
        <div>
          <span className="text-muted">Số đỉnh bao: </span>
          <span className="font-mono">{m}</span>
        </div>
        <div>
          <span className="text-muted">best (khoảng cách²): </span>
          <span className="font-mono font-bold">{s.best}</span>
        </div>
      </div>
      <p className="text-xs text-muted">Đường xanh: đường chứa cạnh đang xét. Đường vàng song song qua điểm đối h[j]: hai đường kẹp sát bao. Nét chấm: hai cặp được xét. Đoạn đỏ: cặp xa nhất hiện tại.</p>
    </div>
  );
}

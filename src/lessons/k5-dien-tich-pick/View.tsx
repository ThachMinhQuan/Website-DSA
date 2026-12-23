import type { ViewProps } from '../../components/sim-types';
import { PlaneView, PPoint, PPoly, PSeg } from '../../renderers/PlaneView';
import type { K5Input, K5State, Pt } from './trace';

export function K5View({ step }: ViewProps<K5Input, K5State, undefined>) {
  const s = step.state;
  if (!s.pts.length) return <p className="text-sm">{step.message}</p>;
  const { pts, i } = s;
  const n = pts.length;
  const O: Pt = [0, 0];
  const j = i >= 0 ? (i + 1) % n : -1;
  const lat = s.phase === 'pick' || s.phase === 'in';
  // điểm nguyên trên cạnh đang xét (bước đếm biên)
  const edgePts: Pt[] = [];
  if (s.phase === 'bien' && i >= 0 && s.g) {
    const [x1, y1] = pts[i];
    const [x2, y2] = pts[j];
    for (let k = 1; k <= s.g; k++) edgePts.push([x1 + ((x2 - x1) * k) / s.g, y1 + ((y2 - y1) * k) / s.g]);
  }
  return (
    <div className="space-y-2">
      <PlaneView fit={[...pts, O]} axes label="Đa giác, tam giác quạt từ gốc toạ độ và điểm nguyên">
        {(P) => (
          <>
            <PPoly P={P} pts={pts} role={lat ? 'da-chot' : 'chua-xet'} fillOpacity={lat ? 0.25 : 0.12} />
            {i >= 0 && s.phase === 'canh' && <PPoly P={P} pts={[O, pts[i], pts[j]]} role={(s.term ?? 0) >= 0 ? 'dang-xet' : 'ket-qua'} fillOpacity={0.35} />}
            {i >= 0 && <PSeg P={P} a={pts[i]} b={pts[j]} role="dang-xet" arrow />}
            {lat && s.inside.map((p, k) => <circle key={`i${k}`} cx={P.X(p[0])} cy={P.Y(p[1])} r={3.5} className="rb rb-ket-qua" />)}
            {lat && s.onB.map((p, k) => <circle key={`b${k}`} cx={P.X(p[0])} cy={P.Y(p[1])} r={3} className="rb rb-dang-xet" />)}
            {edgePts.map((p, k) => (
              <circle key={`e${k}`} cx={P.X(p[0])} cy={P.Y(p[1])} r={4} className="rb rb-so-sanh" />
            ))}
            {pts.map((p, k) => (
              <PPoint key={k} P={P} x={p[0]} y={p[1]} role={k === i || k === j ? 'dang-xet' : 'chua-xet'} label={`P${k + 1}`} r={4} />
            ))}
          </>
        )}
      </PlaneView>
      <div className="flex flex-wrap gap-x-6 gap-y-1 text-sm">
        <div>
          <span className="text-muted">2S (dồn): </span>
          <span className="font-mono">{s.s2}</span>
        </div>
        <div>
          <span className="text-muted">B: </span>
          <span className="font-mono">{s.B}</span>
        </div>
        <div>
          <span className="text-muted">S: </span>
          <span className="font-mono font-bold">{s.area ?? '?'}</span>
        </div>
        <div>
          <span className="text-muted">I: </span>
          <span className="font-mono font-bold">{s.I ?? '?'}</span>
        </div>
      </div>
      <p className="text-xs text-muted">
        Tam giác tô từ gốc O: xanh khi cạnh quay ngược chiều kim đồng hồ quanh O (cộng), đỏ khi cùng chiều (trừ). Bước Pick: chấm xanh là điểm nguyên trên biên, chấm đỏ là điểm nguyên bên trong.
      </p>
    </div>
  );
}

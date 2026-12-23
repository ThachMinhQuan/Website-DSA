import type { ViewProps } from '../../components/sim-types';
import { PlaneView, PPoint, PPoly, PSeg } from '../../renderers/PlaneView';
import type { K6Input, K6State, Pt } from './trace';

export function K6View({ step }: ViewProps<K6Input, K6State, undefined>) {
  const s = step.state;
  if (!s.pts.length || !s.Q) return <p className="text-sm">{step.message}</p>;
  const { pts, Q, i } = s;
  const n = pts.length;
  const far = Math.max(...pts.map((p) => p[0]), Q[0]) + 1.5;
  const fit: Pt[] = [...pts, Q, [far, Q[1]]];
  const resRole = s.res === 'TRONG' ? 'da-chot' : s.res === 'BIEN' ? 'so-sanh' : s.res === 'NGOAI' ? 'ket-qua' : 'dang-xet';
  return (
    <div className="space-y-2">
      <PlaneView fit={fit} axes={false} label={`Điểm ${s.k + 1}: tia ngang từ Q và các cạnh đa giác`}>
        {(P) => (
          <>
            <PPoly P={P} pts={pts} role="chua-xet" fillOpacity={0.15} />
            <PSeg P={P} a={Q} b={[far, Q[1]]} role="so-sanh" arrow />
            {i >= 0 && <PSeg P={P} a={pts[i]} b={pts[(i + 1) % n]} role={s.hit ? 'ket-qua' : 'dang-xet'} />}
            {s.crosses.map((c, k) => (
              <circle key={k} cx={P.X(c[0])} cy={P.Y(c[1])} r={5} className="rb rb-ket-qua" />
            ))}
            {pts.map((p, k) => (
              <PPoint key={k} P={P} x={p[0]} y={p[1]} label={`P${k + 1}`} r={3.5} />
            ))}
            <PPoint P={P} x={Q[0]} y={Q[1]} role={resRole} label={`Q(${Q[0]}, ${Q[1]})`} r={6} dx={-8} dy={-10} />
          </>
        )}
      </PlaneView>
      <div className="flex flex-wrap gap-x-6 gap-y-1 text-sm">
        <div>
          <span className="text-muted">Số giao bên phải: </span>
          <span className="font-mono">{s.crosses.length}</span>
        </div>
        <div>
          <span className="text-muted">Kết quả: </span>
          <span className="font-mono font-bold">{s.res ?? '?'}</span>
        </div>
      </div>
      {s.lines.length > 0 && <pre className="rounded bg-black/5 px-3 py-2 text-xs dark:bg-white/5">{s.lines.join('\n')}</pre>}
      <p className="text-xs text-muted">Mũi tên đứt nét: tia từ Q sang phải. Cạnh đang xét tô xanh đậm, thành đỏ nếu tia cắt nó. Chấm đỏ: các giao điểm đã đếm.</p>
    </div>
  );
}

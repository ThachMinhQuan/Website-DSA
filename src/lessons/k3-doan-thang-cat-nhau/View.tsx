import type { ViewProps } from '../../components/sim-types';
import type { Role } from '../../engine/types';
import { PlaneView, PPoint, PSeg } from '../../renderers/PlaneView';
import type { K3Input, K3State } from './trace';

const SIGN = (d: number) => (d > 0 ? '+' : d < 0 ? '−' : '0');
const SIDE = (d: number): Role => (d > 0 ? 'da-chot' : d < 0 ? 'ket-qua' : 'so-sanh');

export function K3View({ step }: ViewProps<K3Input, K3State, undefined>) {
  const s = step.state;
  if (!s.seg || !s.d) return <p className="text-sm">{step.message}</p>;
  const [A, B, C, D] = s.seg;
  const d = s.d;
  return (
    <div className="space-y-2">
      <PlaneView fit={[A, B, C, D]} axes label={`Cặp ${s.k + 1}: đoạn AB và CD`}>
        {(P) => (
          <>
            <PSeg P={P} a={A} b={B} role="dang-xet" />
            <PSeg P={P} a={C} b={D} role="chua-xet" />
            {s.res === 'CHONG' && s.meet.length === 2 && <PSeg P={P} a={s.meet[0]} b={s.meet[1]} role="ket-qua" />}
            <PPoint P={P} x={A[0]} y={A[1]} role={SIDE(d[0])} label={`A ${SIGN(d[0])}`} dx={-8} dy={-8} />
            <PPoint P={P} x={B[0]} y={B[1]} role={SIDE(d[1])} label={`B ${SIGN(d[1])}`} />
            <PPoint P={P} x={C[0]} y={C[1]} role={SIDE(d[2])} label={`C ${SIGN(d[2])}`} dx={-8} dy={16} />
            <PPoint P={P} x={D[0]} y={D[1]} role={SIDE(d[3])} label={`D ${SIGN(d[3])}`} dy={16} />
            {s.res && s.res !== 'CHONG' && s.meet.map((m, k) => <circle key={k} cx={P.X(m[0])} cy={P.Y(m[1])} r={9} className="re re-ket-qua" />)}
          </>
        )}
      </PlaneView>
      <div className="flex flex-wrap gap-x-6 gap-y-1 text-sm">
        <div>
          <span className="text-muted">A, B so với CD: </span>
          <span className="font-mono">
            {SIGN(d[0])} {SIGN(d[1])}
          </span>
        </div>
        <div>
          <span className="text-muted">C, D so với AB: </span>
          <span className="font-mono">
            {SIGN(d[2])} {SIGN(d[3])}
          </span>
        </div>
        <div>
          <span className="text-muted">Kết quả: </span>
          <span className="font-mono font-bold">{s.res ?? '?'}</span>
        </div>
      </div>
      {s.lines.length > 0 && <pre className="rounded bg-black/5 px-3 py-2 text-xs dark:bg-white/5">{s.lines.join('\n')}</pre>}
      <p className="text-xs text-muted">
        Dấu cạnh mỗi đầu mút là ccw của nó so với đoạn kia: + bên trái (xanh lá), − bên phải (đỏ), 0 thẳng hàng (vàng). Vòng đỏ: điểm chung; đoạn đỏ đậm: phần chồng.
      </p>
    </div>
  );
}

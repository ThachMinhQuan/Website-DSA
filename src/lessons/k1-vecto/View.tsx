import type { ViewProps } from '../../components/sim-types';
import { PlaneView, PPoint, PPoly, PSeg } from '../../renderers/PlaneView';
import type { K1Input, K1State, Pt } from './trace';

export function K1View({ step }: ViewProps<K1Input, K1State, undefined>) {
  const s = step.state;
  if (!s.A || !s.B || !s.C || !s.u || !s.v) return <p className="text-sm">{step.message}</p>;
  const { A, B, C, u, v } = s;
  const D: Pt = [B[0] + v[0], B[1] + v[1]];
  const showDot = s.phase !== 'vec' && s.phase !== 'cross';
  const showCross = s.phase === 'cross' || s.phase === 'in';
  // chân hình chiếu của C lên đường AB: A + u·(u·v / |u|²)
  const t = (s.dot ?? 0) / (u[0] * u[0] + u[1] * u[1]);
  const H: Pt = [A[0] + u[0] * t, A[1] + u[1] * t];
  const fit: Pt[] = [A, B, C, ...(showCross ? [D] : []), ...(showDot ? [H] : [])];
  return (
    <div className="space-y-2">
      <PlaneView fit={fit} axes label={`Bộ ${s.k + 1}: điểm A, B, C và hai vectơ AB, AC`}>
        {(P) => (
          <>
            {showCross && <PPoly P={P} pts={[A, B, D, C]} role={(s.cross ?? 0) >= 0 ? 'da-chot' : 'ket-qua'} fillOpacity={0.3} />}
            {showDot && (
              <>
                <PSeg P={P} a={C} b={H} role="loai" />
                <PSeg P={P} a={A} b={H} role="ket-qua" />
              </>
            )}
            <PSeg P={P} a={A} b={B} role="dang-xet" arrow label="u" />
            <PSeg P={P} a={A} b={C} role="so-sanh" arrow label="v" />
            <PPoint P={P} x={A[0]} y={A[1]} role="dang-xet" label={`A(${A[0]}, ${A[1]})`} dx={-8} dy={16} />
            <PPoint P={P} x={B[0]} y={B[1]} label={`B(${B[0]}, ${B[1]})`} />
            <PPoint P={P} x={C[0]} y={C[1]} label={`C(${C[0]}, ${C[1]})`} />
          </>
        )}
      </PlaneView>
      <div className="grid gap-1 text-sm sm:grid-cols-3">
        <div>
          <span className="text-muted">u·v = </span>
          <span className="font-mono">{s.dot ?? '?'}</span>
        </div>
        <div>
          <span className="text-muted">u×v = </span>
          <span className="font-mono">{s.cross ?? '?'}</span>
        </div>
        <div>
          <span className="text-muted">Góc A: </span>
          <span className="font-mono font-bold">{s.loai ?? '?'}</span>
        </div>
      </div>
      {s.lines.length > 0 && (
        <pre className="rounded bg-black/5 px-3 py-2 text-xs dark:bg-white/5">{s.lines.join('\n')}</pre>
      )}
      <p className="text-xs text-muted">Đoạn đỏ: hình chiếu của v lên đường AB (độ dài có dấu = u·v / |u|). Hình bình hành: diện tích = |u×v|, xanh lá khi v bên trái u, đỏ khi bên phải.</p>
    </div>
  );
}

import type { ViewProps } from '../../components/sim-types';
import { PlaneView, PPoint, PSeg } from '../../renderers/PlaneView';
import type { K4Input, K4State, Pt } from './trace';

export function K4View({ step }: ViewProps<K4Input, K4State, undefined>) {
  const s = step.state;
  if (!s.P || !s.A || !s.B) return <p className="text-sm">{step.message}</p>;
  const { P: p, A, B } = s;
  const u: Pt = [B[0] - A[0], B[1] - A[1]];
  const at = (t: number): Pt => [A[0] + u[0] * t, A[1] + u[1] * t];
  const t = s.t;
  const H = t === null ? null : at(t);
  const N = t === null ? null : at(Math.max(0, Math.min(1, t)));
  // kéo dài đường AB đủ để thấy H
  const lo = Math.min(-0.4, (t ?? 0) - 0.3);
  const hi = Math.max(1.4, (t ?? 1) + 0.3);
  const fit: Pt[] = [p, A, B, ...(H ? [H] : [])];
  const showLine = s.phase !== 'vec' && s.phase !== 'none';
  const showSeg = s.phase === 'doan' || s.phase === 'in';
  return (
    <div className="space-y-2">
      <PlaneView fit={fit} axes label={`Truy vấn ${s.k + 1}: điểm P, đoạn AB và hình chiếu`}>
        {(P) => (
          <>
            <PSeg P={P} a={at(lo)} b={at(hi)} role="loai" />
            <PSeg P={P} a={A} b={B} role="dang-xet" />
            {showLine && H && (
              <>
                <PSeg P={P} a={p} b={H} role="so-sanh" />
                <PPoint P={P} x={H[0]} y={H[1]} role="so-sanh" label="H" r={4} dx={6} dy={14} />
              </>
            )}
            {showSeg && N && <PSeg P={P} a={p} b={N} role="ket-qua" />}
            <PPoint P={P} x={A[0]} y={A[1]} role="dang-xet" label="A" dx={-8} dy={14} />
            <PPoint P={P} x={B[0]} y={B[1]} role="dang-xet" label="B" dy={14} />
            <PPoint P={P} x={p[0]} y={p[1]} role="ket-qua" label={`P(${p[0]}, ${p[1]})`} />
          </>
        )}
      </PlaneView>
      <div className="flex flex-wrap gap-x-6 gap-y-1 text-sm">
        <div>
          <span className="text-muted">t = </span>
          <span className="font-mono">{t === null ? '?' : +t.toFixed(4)}</span>
        </div>
        <div>
          <span className="text-muted">d² tới đường: </span>
          <span className="font-mono">{s.line ?? '?'}</span>
        </div>
        <div>
          <span className="text-muted">d² tới đoạn: </span>
          <span className="font-mono font-bold">{s.seg ?? '?'}</span>
        </div>
      </div>
      {s.lines.length > 0 && <pre className="rounded bg-black/5 px-3 py-2 text-xs dark:bg-white/5">{s.lines.join('\n')}</pre>}
      <p className="text-xs text-muted">Nét chấm: đường thẳng AB kéo dài. Nét đứt vàng: đường vuông góc từ P tới H (khoảng cách tới đường). Nét đỏ: khoảng cách tới đoạn (tới H nếu H trong đoạn, tới đầu mút gần nhất nếu không).</p>
    </div>
  );
}

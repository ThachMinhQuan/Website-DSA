import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import type { A3Input, A3State } from './trace';

const W = 680;
const PAD = 30;
const AXIS = 92;

export function A3View({ step }: ViewProps<A3Input, A3State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  const L = Math.log(s.n);
  const x = (v: number) => PAD + (Math.log(v) / L) * (W - 2 * PAD);
  const sq = Math.sqrt(s.n);
  const mirror = s.d !== null && s.d * s.d <= s.n ? s.n / s.d : null;
  const fx = s.found;
  return (
    <div>
      <p className="font-mono text-sm mb-1">
        n = <b>{s.n}</b>, √n ≈ {sq.toFixed(2)}
        {s.found !== null && <span> · ước nhỏ nhất: {s.found}</span>}
        {s.prime && <span className="font-bold"> · số nguyên tố</span>}
      </p>
      <svg viewBox={`0 0 ${W} 170`} width="100%" style={{ maxWidth: W * 1.2 }} role="img" aria-label={`Trục số thang logarit từ 1 đến ${s.n}, các số đã thử chia và ước đối xứng qua căn n`}>
        <rect x={PAD} y={AXIS - 46} width={x(sq) - PAD} height={92} className="svg-zone" />
        <line x1={PAD} x2={W - PAD} y1={AXIS} y2={AXIS} className="svg-line" strokeWidth={1.5} />
        {[1, s.n].map((v) => (
          <g key={v}>
            <line x1={x(v)} x2={x(v)} y1={AXIS - 6} y2={AXIS + 6} className="svg-line" strokeWidth={1.5} />
            <text x={x(v)} y={AXIS + 22} textAnchor="middle" fontSize={12} className="svg-muted">
              {v}
            </text>
          </g>
        ))}
        <line x1={x(sq)} x2={x(sq)} y1={AXIS - 50} y2={AXIS + 50} className="svg-accent-stroke" strokeWidth={1.5} strokeDasharray="5 4" />
        <text x={x(sq)} y={AXIS + 64} textAnchor="middle" fontSize={12.5} className="svg-accent">
          √n
        </text>
        <text x={PAD + 4} y={AXIS - 34} fontSize={12} className="svg-muted">
          vùng cần thử: d ≤ √n
        </text>
        {s.tested.map((t) => {
          const role = rm.get(`d:${t}`) ?? 'loai';
          return <line key={t} x1={x(t)} x2={x(t)} y1={AXIS - 14} y2={AXIS} className={`re re-${role}`} strokeWidth={role === 'ket-qua' ? 3 : 1.4} />;
        })}
        {s.tested.map((t) =>
          rm.get(`d:${t}`) === 'loai' && t * t <= s.n ? <line key={`m${t}`} x1={x(s.n / t)} x2={x(s.n / t)} y1={AXIS} y2={AXIS + 10} className="re re-loai" strokeWidth={1} /> : null,
        )}
        {s.d !== null && s.d !== fx && (
          <g>
            <path d={`M${x(s.d)},${AXIS - 30} v10`} className="svg-ink-stroke" strokeWidth={1.6} />
            <text x={x(s.d)} y={AXIS - 34} textAnchor="middle" fontSize={13} className="svg-ink" fontWeight={700}>
              d = {s.d}
            </text>
          </g>
        )}
        {mirror !== null && s.d !== fx && (
          <g>
            <path d={`M${x(s.d!)},${AXIS} Q${(x(s.d!) + x(mirror)) / 2},${AXIS + 44} ${x(mirror)},${AXIS}`} fill="none" className="re re-so-sanh" strokeWidth={1.4} />
            <text x={x(mirror)} y={AXIS + 38} textAnchor="middle" fontSize={12} className="svg-muted">
              n/d ≈ {mirror < 100 ? mirror.toFixed(1) : Math.round(mirror)}
            </text>
          </g>
        )}
        {fx !== null && fx !== s.n && (
          <g>
            <path d={`M${x(fx)},${AXIS} Q${(x(fx) + x(s.n / fx)) / 2},${AXIS - 70} ${x(s.n / fx)},${AXIS}`} fill="none" className="re re-ket-qua" strokeWidth={2.4} />
            <text x={x(fx)} y={AXIS + 22} textAnchor="middle" fontSize={13} className="svg-ink" fontWeight={700}>
              {fx}
            </text>
            <text x={x(s.n / fx)} y={AXIS + 22} textAnchor="middle" fontSize={13} className="svg-ink" fontWeight={700}>
              {s.n / fx}
            </text>
          </g>
        )}
      </svg>
      <p className="text-sm text-muted">
        Vạch phía trên trục là các d đã thử; vạch mờ phía dưới là n/d tương ứng, cũng bị loại theo. Đã thử {s.tested.length} số.
      </p>
    </div>
  );
}

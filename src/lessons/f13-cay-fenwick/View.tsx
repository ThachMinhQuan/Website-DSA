import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import type { Role } from '../../engine/types';
import { RoleBox } from '../../renderers/RoleBox';
import type { F13Input, F13State } from './trace';

const CW = 46;
const RH = 30;
const X0 = 12;

export function F13View({ step }: ViewProps<F13Input, F13State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  if (!s.a.length) return <p className="text-sm">{step.message}</p>;
  const n = s.a.length - 1;
  const levels = Math.floor(Math.log2(n)) + 1;
  const W = X0 * 2 + n * CW;
  const aY = 8;
  const top = aY + CW + 18;
  // ô bit[i] vẽ thành thanh phủ đoạn (i - lowbit, i], hàng theo số bit 0 cuối của i
  const H = top + levels * RH + 8;
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-1.5 text-sm">
        {s.ops.map((o, i) => (
          <span
            key={i}
            className="rounded border px-1.5 py-0.5 font-mono"
            style={i === s.cur ? { background: 'var(--r-dang-xet-f)', borderColor: 'var(--r-dang-xet-s)' } : i < s.cur ? { opacity: 0.5 } : undefined}
          >
            {o.t === 1 ? `cộng a[${o.u}] ${o.v >= 0 ? '+' : ''}${o.v}` : `tổng ${o.u}..${o.v}`}
          </span>
        ))}
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" style={{ maxWidth: W * 1.3 }} role="img" aria-label="Mảng gốc và các đoạn của cây Fenwick">
        {Array.from({ length: n }, (_, k) => {
          const i = k + 1;
          return (
            <g key={`a${i}`}>
              <RoleBox x={X0 + k * CW + 2} y={aY} w={CW - 4} h={CW - 6} role={rm.get(`a:${i}`)} text={s.a[i]} fontSize={String(s.a[i]).length > 4 ? 10 : 13} />
              <text x={X0 + k * CW + CW / 2} y={aY + CW + 6} textAnchor="middle" fontSize={11} className="svg-muted">
                {i}
              </text>
            </g>
          );
        })}
        {Array.from({ length: n }, (_, k) => {
          const i = k + 1;
          const lb = i & -i;
          const row = Math.log2(lb);
          const role: Role | undefined = rm.get(`b:${i}`);
          const val = String(s.bit[i]);
          return (
            <RoleBox
              key={`b${i}`}
              x={X0 + (i - lb) * CW + 2}
              y={top + row * RH}
              w={lb * CW - 4}
              h={RH - 6}
              rx={5}
              role={role}
              text={lb * CW > 70 ? `bit[${i}] = ${val}` : val}
              fontSize={val.length > 5 ? 9 : 11}
            />
          );
        })}
      </svg>
      <p className="text-sm text-muted">Mỗi thanh là một ô bit[i], dài đúng lowbit(i) và kết thúc ở cột i. Cộng đi lên (thanh dài dần), tổng tiền tố đi sang trái qua các thanh nối nhau.</p>
      <p className="text-sm">
        {s.acc && (
          <>
            <span className="text-muted">Đang cộng: </span>
            <span className="font-mono">{s.acc}</span>
            <span className="text-muted"> · </span>
          </>
        )}
        <span className="text-muted">Đã in: </span>
        <span className="font-mono">{s.out.length ? s.out.join(' | ') : 'chưa có'}</span>
      </p>
    </div>
  );
}

import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import type { Role } from '../../engine/types';
import { ArrayView } from '../../renderers/ArrayView';
import { RoleBox } from '../../renderers/RoleBox';
import { opText, type F4Input, type F4State } from './trace';

const R = 92;
const C = 130;
const BW = 46;
const BH = 32;

export function F4View({ step }: ViewProps<F4Input, F4State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  if (!s.K) return <p className="text-sm">{step.message}</p>;
  const { K, head, sz } = s;
  const used = new Set<number>();
  for (let t = 0; t < sz; t++) used.add((head + t) % K);
  const tail = sz ? (head + sz - 1) % K : -1;
  const roleOf = (c: number): Role | undefined => rm.get(`b:${c}`) ?? (used.has(c) ? 'so-sanh' : undefined);
  const ang = (c: number) => -Math.PI / 2 + (2 * Math.PI * c) / K;
  const at = (c: number, r: number): [number, number] => [C + r * Math.cos(ang(c)), C + r * Math.sin(ang(c))];
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-1 text-sm font-mono" aria-label="Danh sách thao tác">
        {s.ops.map((o, k) => (
          <span
            key={k}
            className="px-2 py-0.5 rounded border"
            style={k === s.op ? { background: 'var(--r-dang-xet-f)', borderColor: 'var(--r-dang-xet-s)' } : { opacity: k < s.op ? 0.5 : 1, borderColor: 'var(--r-chua-xet-s)' }}
          >
            {opText(o)}
          </span>
        ))}
      </div>
      <div className="flex flex-wrap gap-4 items-center">
        <svg viewBox={`0 0 ${2 * C} ${2 * C}`} width={2 * C} height={2 * C} role="img" aria-label="Mảng vòng">
          <circle cx={C} cy={C} r={R} fill="none" stroke="currentColor" strokeOpacity={0.15} strokeWidth={BH + 8} />
          {Array.from({ length: K }, (_, c) => {
            const [x, y] = at(c, R);
            const [lx, ly] = at(c, R + 34);
            return (
              <g key={c}>
                <RoleBox x={x - BW / 2} y={y - BH / 2} w={BW} h={BH} rx={6} role={roleOf(c)} text={used.has(c) || rm.get(`b:${c}`) ? s.buf[c] : ''} fontSize={13} />
                <text x={lx} y={ly + 4} textAnchor="middle" fontSize={11} fill="currentColor" opacity={0.6}>
                  {c}
                </text>
              </g>
            );
          })}
          {(() => {
            const [hx, hy] = at(head, R - 52);
            return (
              <text x={hx} y={hy + 4} textAnchor="middle" fontSize={12} fontWeight={700} fill="var(--r-dang-xet-s)">
                head
              </text>
            );
          })()}
          {tail >= 0 &&
            tail !== head &&
            (() => {
              const [tx, ty] = at(tail, R - 52);
              return (
                <text x={tx} y={ty + 4} textAnchor="middle" fontSize={12} fontWeight={700} fill="var(--r-ket-qua-s)">
                  cuối
                </text>
              );
            })()}
          <text x={4} y={16} fontSize={13} fill="currentColor">
            sz = {sz}/{K}
          </text>
        </svg>
        <div className="flex-1 min-w-[220px] space-y-2">
          <ArrayView
            values={s.buf.map((v, c) => (used.has(c) || rm.get(`b:${c}`) ? String(v) : ''))}
            roles={Array.from({ length: K }, (_, c) => roleOf(c))}
            pointers={[{ index: head, label: 'head' }, ...(tail >= 0 && tail !== head ? [{ index: tail, label: 'cuối' }] : [])]}
            cell={42}
            maxScale={1.1}
            title="Cùng mảng đó trải thẳng"
          />
          <p className="text-sm">
            Đã in: <span className="font-mono">{s.out.length ? s.out.join(', ') : 'chưa có'}</span>
          </p>
        </div>
      </div>
      <p className="text-sm text-muted">Ô gạch: đang chứa phần tử. Đi theo chiều kim đồng hồ từ head qua sz ô là cả hàng, có thể vượt qua ô K − 1 về ô 0.</p>
    </div>
  );
}

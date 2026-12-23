import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import type { Role } from '../../engine/types';
import { ArrayView } from '../../renderers/ArrayView';
import { RoleBox } from '../../renderers/RoleBox';
import type { F2Input, F2State } from './trace';

const SB = 40;

export function F2View({ step }: ViewProps<F2Input, F2State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  if (!s.s) return <p className="text-sm">{step.message}</p>;
  const n = s.s.length;
  const closed = new Set<number>();
  for (const [a, b] of s.pairs) {
    closed.add(a);
    closed.add(b);
  }
  const roles: (Role | undefined)[] = Array.from({ length: n }, (_, k) => rm.get(`s:${k}`) ?? (closed.has(k) ? 'da-chot' : undefined));
  const H = Math.max(3, s.stack.length + 1) * (SB + 4) + 30;
  return (
    <div className="flex flex-wrap gap-6 items-end">
      <div className="flex-1 min-w-[260px]">
        <ArrayView
          values={s.s.split('')}
          roles={roles}
          pointers={s.i >= 0 && s.i < n ? [{ index: s.i, label: 'i' }] : []}
          indexLabel={(k) => String(k + 1)}
          cell={n > 24 ? 30 : 40}
          maxScale={1.15}
          title="Xâu ngoặc"
        />
        <p className="text-sm text-muted mt-2">Ô xanh lá: đã khớp thành cặp. Ô mờ: chỗ lỗi.</p>
      </div>
      <div>
        <svg viewBox={`0 0 ${SB + 70} ${H}`} width={SB + 70} height={H} role="img" aria-label="Ngăn xếp các ngoặc mở">
          <path d={`M 8 6 L 8 ${H - 24} L ${SB + 24} ${H - 24} L ${SB + 24} 6`} fill="none" stroke="currentColor" strokeOpacity={0.5} strokeWidth={2} />
          {s.stack.map((p, k) => {
            const y = H - 24 - (k + 1) * (SB + 4);
            const top = k === s.stack.length - 1;
            return (
              <g key={p}>
                <RoleBox x={12} y={y} w={SB + 8} h={SB} rx={5} role={rm.get(`s:${p}`) ?? (top ? 'so-sanh' : 'chua-xet')} text={s.s[p]} sub={`vt ${p + 1}`} fontSize={16} />
                {top && (
                  <text x={SB + 30} y={y + SB / 2 + 4} fontSize={12} fill="currentColor">
                    đỉnh
                  </text>
                )}
              </g>
            );
          })}
          <text x={8} y={H - 6} fontSize={12} fill="currentColor" opacity={0.7}>
            {s.stack.length ? 'ngăn xếp' : 'rỗng'}
          </text>
        </svg>
      </div>
    </div>
  );
}

import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import type { Role } from '../../engine/types';
import { RoleBox } from '../../renderers/RoleBox';
import type { ActStatus, D1Input, D1State } from './trace';

const STATUS_ROLE: Record<ActStatus, Role> = { cho: 'chua-xet', dang: 'dang-xet', chon: 'da-chot', bo: 'loai' };

export function D1View({ step }: ViewProps<D1Input, D1State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  if (!s.acts.length) return <p className="text-sm">Số hoạt động chọn được: {s.count}</p>;
  const lo = Math.min(...s.acts.map((a) => a.s));
  const hi = Math.max(...s.acts.map((a) => a.e));
  const W = 540;
  const left = 70;
  const rowH = 32;
  const top = 26;
  const H = top + s.acts.length * rowH + 30;
  const x = (v: number) => left + ((v - lo) * (W - left - 16)) / Math.max(1, hi - lo);
  const ticks = hi - lo <= 24 ? Array.from({ length: hi - lo + 1 }, (_, k) => lo + k) : Array.from({ length: 7 }, (_, k) => Math.round(lo + ((hi - lo) * k) / 6));
  return (
    <div className="space-y-2">
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ maxWidth: W * 1.2 }} role="img" aria-label="Các hoạt động trên trục thời gian, theo thứ tự xét">
        {ticks.map((t) => (
          <g key={t}>
            <line x1={x(t)} x2={x(t)} y1={top - 6} y2={H - 24} stroke="currentColor" strokeOpacity={0.08} />
            <text x={x(t)} y={H - 10} fontSize={11} textAnchor="middle" className="svg-muted">
              {t}
            </text>
          </g>
        ))}
        {s.lastEnd !== null && s.mode === 'ket-thuc' && (
          <g>
            <line x1={x(s.lastEnd)} x2={x(s.lastEnd)} y1={top - 14} y2={H - 24} stroke="currentColor" strokeWidth={2} strokeDasharray="5 4" />
            <text x={x(s.lastEnd) + 4} y={top - 14} fontSize={11}>
              lastEnd = {s.lastEnd}
            </text>
          </g>
        )}
        {s.acts.map((a, k) => (
          <g key={a.id}>
            <text x={left - 8} y={top + k * rowH + 20} fontSize={12} textAnchor="end" className="svg-muted">
              #{a.id + 1}
            </text>
            <RoleBox x={x(a.s)} y={top + k * rowH + 3} w={Math.max(6, x(a.e) - x(a.s))} h={rowH - 6} rx={4} role={rm.get(`a:${a.id}`) ?? STATUS_ROLE[a.status]} text={`${a.s}–${a.e}`} fontSize={13} />
          </g>
        ))}
      </svg>
      <p className="text-xs text-muted">Mỗi hàng là một hoạt động, xếp theo thứ tự xét (đã sắp). Viền đôi: đã chọn; chấm mờ: bỏ vì chồng lên hoạt động đã chọn.</p>
    </div>
  );
}

import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import type { Role } from '../../engine/types';
import { ArrayView } from '../../renderers/ArrayView';
import { RoleBox } from '../../renderers/RoleBox';
import type { D2Input, D2State } from './trace';

export function D2View({ step }: ViewProps<D2Input, D2State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  if (!s.meetings.length) return <p className="text-sm">Số phòng cần: {s.rooms}</p>;
  const lo = Math.min(...s.meetings.map((m) => m.s));
  const hi = Math.max(...s.meetings.map((m) => m.e));
  const W = 540;
  const left = 74;
  const rowH = 36;
  const top = 18;
  const nRooms = Math.max(1, s.rooms);
  const H = top + nRooms * rowH + 30;
  const x = (v: number) => left + ((v - lo) * (W - left - 16)) / Math.max(1, hi - lo);
  const ticks = hi - lo <= 24 ? Array.from({ length: hi - lo + 1 }, (_, k) => lo + k) : Array.from({ length: 7 }, (_, k) => Math.round(lo + ((hi - lo) * k) / 6));
  const curS = s.cur >= 0 ? s.meetings[s.cur].s : null;
  const waiting = s.meetings.filter((m) => m.room < 0);
  return (
    <div className="space-y-3">
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ maxWidth: W * 1.2 }} role="img" aria-label="Biểu đồ Gantt: mỗi hàng là một phòng">
        {ticks.map((t) => (
          <g key={t}>
            <line x1={x(t)} x2={x(t)} y1={top - 4} y2={H - 24} stroke="currentColor" strokeOpacity={0.08} />
            <text x={x(t)} y={H - 10} fontSize={11} textAnchor="middle" className="svg-muted">
              {t}
            </text>
          </g>
        ))}
        {Array.from({ length: s.rooms }, (_, r) => (
          <text key={r} x={left - 8} y={top + r * rowH + 22} fontSize={12} textAnchor="end" className="svg-muted">
            phòng {r + 1}
          </text>
        ))}
        {s.meetings
          .filter((m) => m.room >= 0)
          .map((m) => (
            <RoleBox key={m.id} x={x(m.s)} y={top + m.room * rowH + 4} w={Math.max(6, x(m.e) - x(m.s))} h={rowH - 8} rx={4} role={rm.get(`m:${m.id}`) ?? 'da-chot'} text={`${m.s}–${m.e}`} fontSize={13} />
          ))}
        {curS !== null && <line x1={x(curS)} x2={x(curS)} y1={top - 8} y2={H - 24} stroke="currentColor" strokeWidth={2} strokeDasharray="5 4" />}
      </svg>
      <div className="flex flex-wrap gap-4">
        <div className="min-w-0">
          <ArrayView
            values={s.heap.map((h) => h[0])}
            roles={s.heap.map((h) => rm.get(`h:${h[1]}`) as Role | undefined)}
            indexLabel={(i) => `p${s.heap[i][1] + 1}`}
            cell={40}
            maxScale={1}
            title="Heap giờ rảnh (đỉnh ở ô đầu); nhãn dưới là phòng"
          />
        </div>
        {waiting.length > 0 && (
          <p className="text-sm text-muted self-center">
            Chưa xếp: {waiting.map((m) => `[${m.s}, ${m.e})`).join(', ')}
          </p>
        )}
      </div>
    </div>
  );
}

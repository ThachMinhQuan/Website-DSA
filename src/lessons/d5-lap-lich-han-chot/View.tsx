import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import type { Role } from '../../engine/types';
import { ArrayView } from '../../renderers/ArrayView';
import { GridView } from '../../renderers/GridView';
import { RoleBox } from '../../renderers/RoleBox';
import type { D5Input, D5State } from './trace';

export function D5View({ step }: ViewProps<D5Input, D5State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  if (!s.jobs.length) return <p className="text-sm">Tổng thưởng: {s.total}{s.best !== null ? ` (dùng heap: ${s.best})` : ''}</p>;

  const roles = new Map<string, Role>();
  s.jobs.forEach((j, c) => {
    const r = rm.get(`j:${j.id}`) ?? (j.st === 'chon' ? 'da-chot' : j.st === 'bo' ? 'loai' : undefined);
    if (r) {
      roles.set(`0,${c}`, r);
      roles.set(`1,${c}`, r);
    }
  });

  // Lịch: các việc đang chọn xếp theo hạn tăng dần vào các ô thời gian [0,1), [1,2), ...
  const inHeap = new Set(s.heap.map((x) => x[1]));
  const sched = s.jobs.filter((j) => inHeap.has(j.id));
  const slot = 56;
  const left = 8;
  const W = Math.max(left * 2 + Math.max(sched.length, 1) * slot, 200);
  return (
    <div className="space-y-3">
      <div className="min-w-0">
        <GridView
          values={[s.jobs.map((j) => String(j.d)), s.jobs.map((j) => String(j.p))]}
          roles={roles}
          rowHeaders={['hạn', 'thưởng']}
          colHeaders={s.jobs.map((j) => `v${j.id + 1}`)}
          cellW={44}
          title="Các việc theo hạn chót tăng dần"
        />
      </div>
      <div className="min-w-0">
        <p className="text-sm text-muted mb-1">Lịch làm (mỗi ô 1 đơn vị thời gian, việc hạn sớm làm trước):</p>
        <svg viewBox={`0 0 ${W} 66`} width="100%" style={{ maxWidth: W * 1.3 }} role="img" aria-label="Lịch các việc đang chọn">
          {sched.map((j, k) => (
            <g key={j.id}>
              <RoleBox x={left + k * slot + 2} y={4} w={slot - 4} h={40} rx={5} role={rm.get(`j:${j.id}`) ?? 'da-chot'} text={`v${j.id + 1}`} sub={`hạn ${j.d}`} fontSize={13} />
              <text x={left + k * slot} y={60} fontSize={11} textAnchor="middle" className="svg-muted">
                {k}
              </text>
            </g>
          ))}
          {sched.length > 0 && (
            <text x={left + sched.length * slot} y={60} fontSize={11} textAnchor="middle" className="svg-muted">
              {sched.length}
            </text>
          )}
          {!sched.length && (
            <text x={left} y={30} fontSize={12} className="svg-muted">
              (chưa chọn việc nào)
            </text>
          )}
        </svg>
      </div>
      <div className="min-w-0">
        <ArrayView
          values={s.heap.map((x) => x[0])}
          roles={s.heap.map((x) => rm.get(`h:${x[1]}`))}
          indexLabel={(i) => `v${s.heap[i][1] + 1}`}
          cell={44}
          maxScale={1}
          title="Heap nhỏ nhất theo tiền thưởng (đỉnh ở ô đầu)"
        />
      </div>
      {s.best !== null && s.total !== null && (
        <p className="text-sm">
          Không thay việc: <b>{s.total}</b>; dùng heap: <b>{s.best}</b>.
        </p>
      )}
    </div>
  );
}

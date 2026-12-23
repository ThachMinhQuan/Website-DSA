import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import type { Role } from '../../engine/types';
import { ArrayView } from '../../renderers/ArrayView';
import { ensurePositions, type GEdge } from '../../renderers/graph';
import { GraphView } from '../../renderers/GraphView';
import type { E17Input, E17State } from './trace';

export function E17View({ step }: ViewProps<E17Input, E17State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  if (!s.n) return <p className="text-sm">{step.message}</p>;
  const edges: GEdge[] = s.edges.map(([u, v, w]) => ({ u, v, w }));
  const nodeRoles = new Map<number, Role>();
  for (const v of s.topo) nodeRoles.set(v, 'da-chot');
  for (let v = 1; v <= s.n; v++) {
    const r = rm.get(`v:${v}`);
    if (r) nodeRoles.set(v, r);
  }
  const edgeRoles = new Map<number, Role>();
  for (const k of s.best) edgeRoles.set(k, 'ket-qua');
  if (s.edge >= 0) edgeRoles.set(s.edge, 'dang-xet');
  const badges: Record<number, string> = {};
  for (let v = 1; v <= s.n; v++) badges[v] = s.dist[v] === null ? '–' : `${s.dist[v]}/${s.cnt[v]}`;
  return (
    <div className="space-y-2">
      <div style={{ maxWidth: 520 }}>
        <GraphView n={s.n} edges={edges} directed pos={ensurePositions(s.n, undefined)} nodeRoles={nodeRoles} edgeRoles={edgeRoles} badges={badges} title="DAG, nhãn trên đỉnh là dist/cnt" />
      </div>
      <p className="text-sm text-muted">Nhãn trên mỗi đỉnh: độ dài đường dài nhất từ 1 / số đường đạt. "–" là chưa tới được.</p>
      <div className="flex flex-wrap gap-6 items-start">
        <div className="min-w-0">
          <ArrayView values={s.queue.length ? s.queue : ['']} indexLabel={() => ''} cell={36} maxScale={1} title="Hàng đợi (bậc vào bằng 0)" />
          <p className="text-xs text-muted">hàng đợi</p>
        </div>
        <div className="min-w-0">
          <ArrayView values={s.topo.length ? s.topo : ['']} roles={s.topo.map(() => 'da-chot')} indexLabel={(i) => String(i + 1)} cell={36} maxScale={1} title="Thứ tự tô pô" />
          <p className="text-xs text-muted">thứ tự tô pô</p>
        </div>
      </div>
    </div>
  );
}

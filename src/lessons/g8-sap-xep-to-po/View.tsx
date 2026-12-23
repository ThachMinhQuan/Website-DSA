import type { ViewProps } from '../../components/sim-types';
import { GraphView } from '../../renderers/GraphView';
import { positionsFor, presetPositions, splitRoles, type GraphAux } from '../_do-thi/kit';
import { parseG8, presetsG8, type G8Input, type G8State } from './trace';

let PRESET_POS: ReturnType<typeof presetPositions> | null = null;
export const presetPosG8 = () => (PRESET_POS ??= presetPositions(presetsG8, parseG8));

export function G8View({ step, input, aux }: ViewProps<G8Input, G8State, GraphAux>) {
  const s = step.state;
  if (!s.n) return <p className="text-sm">{step.message}</p>;
  const { nodeRoles, edgeRoles } = splitRoles(step.marks);
  const badges: Record<number, string> = {};
  for (let v = 1; v <= s.n; v++) badges[v] = `vào ${s.indeg[v]}`;
  const pos = positionsFor(input.n, input.edges, aux, presetPosG8());
  return (
    <div className="space-y-3">
      <GraphView n={s.n} edges={s.edges} directed weighted={false} pos={pos} nodeRoles={nodeRoles} edgeRoles={edgeRoles} badges={badges} title={`Đồ thị môn học ${s.n} đỉnh; nhãn trên đỉnh là bậc vào còn lại`} />
      <div className="grid gap-2 text-sm sm:grid-cols-2">
        <div>
          <span className="text-muted">Heap (nhỏ nhất bên trái): </span>
          <span className="font-mono">{s.heap.length ? s.heap.join(' ') : 'rỗng'}</span>
        </div>
        <div>
          <span className="text-muted">Thứ tự đã học: </span>
          <span className="font-mono">{s.order.length ? s.order.join(' ') : '–'}</span>
        </div>
      </div>
    </div>
  );
}

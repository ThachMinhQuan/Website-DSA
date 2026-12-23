import type { ViewProps } from '../../components/sim-types';
import { GraphView } from '../../renderers/GraphView';
import { positionsFor, presetPositions, splitRoles, type GraphAux } from '../_do-thi/kit';
import { parseG18, presetsG18, type G18Input, type G18State } from './trace';

let PRESET_POS: ReturnType<typeof presetPositions> | null = null;
export const presetPosG18 = () => (PRESET_POS ??= presetPositions(presetsG18, parseG18));

export function G18View({ step, input, aux }: ViewProps<G18Input, G18State, GraphAux>) {
  const s = step.state;
  if (!s.n) return <p className="text-sm">{step.message}</p>;
  const { nodeRoles, edgeRoles } = splitRoles(step.marks);
  const badges: Record<number, string> = {};
  s.path.forEach((v, i) => (badges[v] = `#${i + 1}`));
  const pos = positionsFor(input.n, input.edges, aux, presetPosG18());
  return (
    <div className="space-y-3">
      <GraphView n={s.n} edges={s.edges} directed={false} weighted={false} pos={pos} nodeRoles={nodeRoles} edgeRoles={edgeRoles} badges={badges} title={`${s.n} điểm tham quan; nhãn #k là vị trí thứ k trên đường đang thử`} />
      <div className="grid gap-2 text-sm sm:grid-cols-3">
        <div>
          <span className="text-muted">Số lời gọi: </span>
          <span className="font-mono">{s.calls}</span>
        </div>
        <div>
          <span className="text-muted">Bị chặn nhờ nhớ: </span>
          <span className="font-mono">{s.memoHits}</span>
        </div>
        <div>
          <span className="text-muted">Trạng thái thất bại đã nhớ: </span>
          <span className="font-mono">{s.deadCount}</span>
        </div>
      </div>
    </div>
  );
}

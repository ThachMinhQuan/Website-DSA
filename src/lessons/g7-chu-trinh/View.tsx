import type { ViewProps } from '../../components/sim-types';
import { GraphView } from '../../renderers/GraphView';
import { positionsFor, presetPositions, splitRoles, type GraphAux } from '../_do-thi/kit';
import { COLOR_NAME, parseG7, presetsG7, type G7Input, type G7State } from './trace';

let PRESET_POS: ReturnType<typeof presetPositions> | null = null;
export const presetPosG7 = () => (PRESET_POS ??= presetPositions(presetsG7, parseG7));

export function G7View({ step, input, aux }: ViewProps<G7Input, G7State, GraphAux>) {
  const s = step.state;
  if (!s.n) return <p className="text-sm">{step.message}</p>;
  const { nodeRoles, edgeRoles } = splitRoles(step.marks);
  const badges: Record<number, string> = {};
  for (let v = 1; v <= s.n; v++) badges[v] = COLOR_NAME[s.color[v]];
  const pos = positionsFor(input.n, input.edges, aux, presetPosG7());
  return (
    <div className="space-y-3">
      <GraphView n={s.n} edges={s.edges} directed weighted={false} pos={pos} nodeRoles={nodeRoles} edgeRoles={edgeRoles} badges={badges} title={`Đồ thị chờ ${s.n} tiến trình; nhãn trên đỉnh là màu trắng / xám / đen`} />
      <div className="text-sm">
        <span className="text-muted">Đường đi hiện tại (các đỉnh xám): </span>
        <span className="font-mono">{s.stack.length ? s.stack.join(' → ') : 'rỗng'}</span>
      </div>
      {s.cycle.length > 0 && (
        <p className="text-sm">
          <span className="text-muted">Vòng bế tắc: </span>
          <span className="font-mono">
            {s.cycle.join(' → ')} → {s.cycle[0]}
          </span>
        </p>
      )}
    </div>
  );
}

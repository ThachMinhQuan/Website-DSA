import type { ViewProps } from '../../components/sim-types';
import { GraphView } from '../../renderers/GraphView';
import { positionsFor, presetPositions, splitRoles, type GraphAux } from '../_do-thi/kit';
import { parseH15, presetsH15, type H15Input, type H15State } from './trace';

let PRESET_POS: ReturnType<typeof presetPositions> | null = null;
export const presetPosH15 = () => (PRESET_POS ??= presetPositions(presetsH15, parseH15));

export function H15View({ step, input, aux }: ViewProps<H15Input, H15State, GraphAux>) {
  const s = step.state;
  if (!s.n) return <p className="text-sm">{step.message}</p>;
  const { nodeRoles, edgeRoles } = splitRoles(step.marks);
  const pos = positionsFor(input.n, input.edges, aux, presetPosH15());
  const edgeLabels = s.edges.map((e, k) => `${s.flow[k]}/${e.w}`);
  return (
    <div className="space-y-3">
      <GraphView n={s.n} edges={s.edges} directed pos={pos} nodeRoles={nodeRoles} edgeRoles={edgeRoles} edgeLabels={edgeLabels} title={`Mạng ${s.n} trạm, phát ở 1, nhận ở ${s.n}; nhãn trên ống là luồng/sức chứa; ống chấm mờ là đã đầy`} />
      <div className="grid gap-2 text-sm sm:grid-cols-2">
        <div>
          <span className="text-muted">Lượt BFS: </span>
          <span className="font-mono">{s.round}</span>
        </div>
        <div>
          <span className="text-muted">Tổng luồng: </span>
          <span className="font-mono font-bold">{s.total}</span>
        </div>
      </div>
    </div>
  );
}

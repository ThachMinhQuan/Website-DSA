import type { ViewProps } from '../../components/sim-types';
import { GraphView } from '../../renderers/GraphView';
import { positionsFor, presetPositions, splitRoles, type GraphAux } from '../_do-thi/kit';
import { parseG9, presetsG9, type G9Input, type G9State } from './trace';

let PRESET_POS: ReturnType<typeof presetPositions> | null = null;
export const presetPosG9 = () => (PRESET_POS ??= presetPositions(presetsG9, parseG9));

export function G9View({ step, input, aux }: ViewProps<G9Input, G9State, GraphAux>) {
  const s = step.state;
  if (!s.n) return <p className="text-sm">{step.message}</p>;
  const { nodeRoles, edgeRoles } = splitRoles(step.marks);
  const badges: Record<number, string> = {};
  for (let v = 1; v <= s.n; v++) if (s.num[v]) badges[v] = `${s.num[v]}/${s.low[v]}`;
  const pos = positionsFor(input.n, input.edges, aux, presetPosG9());
  const cuts = s.cut.map((c, v) => (c ? v : 0)).filter((v) => v > 0);
  return (
    <div className="space-y-3">
      <GraphView n={s.n} edges={s.edges} directed={false} weighted={false} pos={pos} nodeRoles={nodeRoles} edgeRoles={edgeRoles} badges={badges} title={`Mạng ${s.n} máy; nhãn trên đỉnh là num/low; cạnh cây viền đôi, cạnh ngược viền gạch`} />
      <div className="grid gap-2 text-sm sm:grid-cols-3">
        <div>
          <span className="text-muted">Ngăn xếp: </span>
          <span className="font-mono">{s.stack.length ? s.stack.join(' ') : 'rỗng'}</span>
        </div>
        <div>
          <span className="text-muted">Đỉnh khớp: </span>
          <span className="font-mono">{cuts.length ? cuts.join(' ') : '–'}</span>
        </div>
        <div>
          <span className="text-muted">Cầu: </span>
          <span className="font-mono">{s.bridges.length ? s.bridges.map((k) => `${s.edges[k].u}–${s.edges[k].v}`).join(', ') : '–'}</span>
        </div>
      </div>
    </div>
  );
}

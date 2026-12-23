import type { ViewProps } from '../../components/sim-types';
import { GraphView } from '../../renderers/GraphView';
import { positionsFor, presetPositions, splitRoles, type GraphAux } from '../_do-thi/kit';
import { parseG17, presetsG17, type G17Input, type G17State } from './trace';

let PRESET_POS: ReturnType<typeof presetPositions> | null = null;
export const presetPosG17 = () => (PRESET_POS ??= presetPositions(presetsG17, parseG17));

export function G17View({ step, input, aux }: ViewProps<G17Input, G17State, GraphAux>) {
  const s = step.state;
  if (!s.n) return <p className="text-sm">{step.message}</p>;
  const { nodeRoles, edgeRoles } = splitRoles(step.marks);
  const badges: Record<number, string> = {};
  for (let v = 1; v <= s.n; v++) badges[v] = `bậc ${s.deg[v]}`;
  const pos = positionsFor(input.n, input.edges, aux, presetPosG17());
  const left = s.used.filter((u) => !u).length;
  return (
    <div className="space-y-3">
      <GraphView n={s.n} edges={s.edges} directed={false} weighted={false} pos={pos} nodeRoles={nodeRoles} edgeRoles={edgeRoles} badges={badges} title={`${s.n} ngã tư, ${s.edges.length} con phố; phố đã đi viền đôi`} />
      <div className="grid gap-2 text-sm sm:grid-cols-2">
        <div>
          <span className="text-muted">Ngăn xếp (đáy → đỉnh): </span>
          <span className="font-mono">{s.stack.length ? s.stack.join(' ') : 'rỗng'}</span>
        </div>
        <div>
          <span className="text-muted">{s.done ? 'Hành trình: ' : 'Đường (đang ghi ngược): '}</span>
          <span className="font-mono">{s.path.length ? s.path.join(s.done ? ' → ' : ' ') : '–'}</span>
        </div>
      </div>
      <p className="text-sm text-muted">Còn {left} phố chưa đi.</p>
    </div>
  );
}

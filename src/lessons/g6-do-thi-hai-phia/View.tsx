import type { ViewProps } from '../../components/sim-types';
import { GraphView } from '../../renderers/GraphView';
import { positionsFor, presetPositions, splitRoles, type GraphAux } from '../_do-thi/kit';
import { parseG6, presetsG6, type G6Input, type G6State } from './trace';

let PRESET_POS: ReturnType<typeof presetPositions> | null = null;
export const presetPosG6 = () => (PRESET_POS ??= presetPositions(presetsG6, parseG6));

export function G6View({ step, input, aux }: ViewProps<G6Input, G6State, GraphAux>) {
  const s = step.state;
  if (!s.n) return <p className="text-sm">{step.message}</p>;
  const { nodeRoles, edgeRoles } = splitRoles(step.marks);
  const badges: Record<number, string> = {};
  for (let v = 1; v <= s.n; v++) if (s.col[v]) badges[v] = `đội ${s.col[v]}`;
  const pos = positionsFor(input.n, input.edges, aux, presetPosG6());
  const team = (c: number) =>
    s.col
      .map((x, v) => (x === c ? v : 0))
      .filter((v) => v > 0)
      .join(' ');
  return (
    <div className="space-y-3">
      <GraphView n={s.n} edges={s.edges} directed={false} weighted={false} pos={pos} nodeRoles={nodeRoles} edgeRoles={edgeRoles} badges={badges} title={`Đồ thị "ghét nhau" ${s.n} đỉnh; viền đôi là đội 1, viền gạch là đội 2`} />
      <div className="grid gap-2 text-sm sm:grid-cols-2">
        <div>
          <span className="text-muted">Hàng đợi: </span>
          <span className="font-mono">{s.queue.length ? s.queue.join(' ') : 'rỗng'}</span>
        </div>
        <div>
          <div>
            <span className="text-muted">Đội 1: </span>
            <span className="font-mono">{team(1) || '–'}</span>
          </div>
          <div>
            <span className="text-muted">Đội 2: </span>
            <span className="font-mono">{team(2) || '–'}</span>
          </div>
        </div>
      </div>
      {s.cycle.length > 0 && (
        <p className="text-sm">
          <span className="text-muted">Chu trình lẻ: </span>
          <span className="font-mono">
            {s.cycle.join(' → ')} → {s.cycle[0]}
          </span>
        </p>
      )}
    </div>
  );
}

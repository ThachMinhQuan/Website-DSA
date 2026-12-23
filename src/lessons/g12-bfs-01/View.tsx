import type { ViewProps } from '../../components/sim-types';
import { GraphView } from '../../renderers/GraphView';
import { positionsFor, presetPositions, splitRoles, type GraphAux } from '../_do-thi/kit';
import { parseG12, presetsG12, type G12Input, type G12State } from './trace';

let PRESET_POS: ReturnType<typeof presetPositions> | null = null;
export const presetPosG12 = () => (PRESET_POS ??= presetPositions(presetsG12, parseG12));

export function G12View({ step, input, aux }: ViewProps<G12Input, G12State, GraphAux>) {
  const s = step.state;
  if (!s.n) return <p className="text-sm">{step.message}</p>;
  const { nodeRoles, edgeRoles } = splitRoles(step.marks);
  const badges: Record<number, string> = {};
  for (let v = 1; v <= s.n; v++) badges[v] = s.dist[v] < 0 ? '∞' : `d=${s.dist[v]}`;
  const pos = positionsFor(input.n, input.edges, aux, presetPosG12());
  return (
    <div className="space-y-3">
      <GraphView n={s.n} edges={s.edges} directed={false} pos={pos} nodeRoles={nodeRoles} edgeRoles={edgeRoles} badges={badges} title={`Mạng đường ${s.n} thành phố, xuất phát từ ${s.s}; số trên cạnh là phí`} />
      <div>
        <p className="mb-1 text-sm font-semibold">Deque (đầu bên trái); số nhỏ là khoảng cách lúc đẩy vào</p>
        <div className="flex min-h-10 flex-wrap items-center gap-1 rounded border p-1.5">
          {s.dq.map(([v, d], i) => (
            <span
              key={i}
              className="rounded border px-2 font-mono text-sm"
              style={d > s.dist[v] ? { opacity: 0.5, textDecoration: 'line-through' } : i === 0 ? { background: 'var(--r-dang-xet-f)', borderColor: 'var(--r-dang-xet-s)' } : undefined}
              title={d > s.dist[v] ? 'bản cũ' : undefined}
            >
              {v}
              <sub className="ml-0.5 text-muted">{d}</sub>
            </span>
          ))}
          {!s.dq.length && <span className="text-sm text-muted">rỗng</span>}
        </div>
      </div>
    </div>
  );
}

import type { ViewProps } from '../../components/sim-types';
import { GraphView } from '../../renderers/GraphView';
import { positionsFor, presetPositions, splitRoles, type GraphAux } from '../_do-thi/kit';
import { parseG16, presetsG16, type G16Input, type G16State } from './trace';

let PRESET_POS: ReturnType<typeof presetPositions> | null = null;
export const presetPosG16 = () => (PRESET_POS ??= presetPositions(presetsG16, parseG16));

export function G16View({ step, input, aux }: ViewProps<G16Input, G16State, GraphAux>) {
  const s = step.state;
  if (!s.n) return <p className="text-sm">{step.message}</p>;
  const { nodeRoles, edgeRoles } = splitRoles(step.marks);
  const badges: Record<number, string> = {};
  for (let v = 1; v <= s.n; v++) badges[v] = s.inTree[v] ? 'trong cây' : s.best[v] < 0 ? 'best ∞' : `best ${s.best[v]}`;
  const pos = positionsFor(input.n, input.edges, aux, presetPosG16());
  return (
    <div className="space-y-3">
      <GraphView n={s.n} edges={s.edges} directed={false} pos={pos} nodeRoles={nodeRoles} edgeRoles={edgeRoles} badges={badges} title={`${s.n} làng; cạnh viền dày là cạnh của cây, viền gạch là cạnh ứng viên best[v]`} />
      <div>
        <p className="mb-1 text-sm font-semibold">Heap (chi phí, làng), nhỏ nhất bên trái; gạch ngang là bản cũ</p>
        <div className="flex min-h-10 flex-wrap items-center gap-1 rounded border p-1.5">
          {s.heap.map(([d, v], i) => {
            const stale = s.inTree[v] || d > s.best[v];
            return (
              <span key={i} className="rounded border px-2 font-mono text-sm" style={stale ? { opacity: 0.5, textDecoration: 'line-through' } : i === 0 ? { background: 'var(--r-dang-xet-f)', borderColor: 'var(--r-dang-xet-s)' } : undefined}>
                ({d}, {v})
              </span>
            );
          })}
          {!s.heap.length && <span className="text-sm text-muted">rỗng</span>}
        </div>
      </div>
      <p className="text-sm">
        <span className="text-muted">Tổng chi phí cây: </span>
        <span className="font-mono">{s.total}</span>
      </p>
    </div>
  );
}

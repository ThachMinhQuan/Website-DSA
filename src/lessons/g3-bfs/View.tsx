import type { ViewProps } from '../../components/sim-types';
import { GraphView } from '../../renderers/GraphView';
import { positionsFor, presetPositions, splitRoles, type GraphAux } from '../_do-thi/kit';
import { parseG3, presetsG3, type G3Input, type G3State } from './trace';

let PRESET_POS: ReturnType<typeof presetPositions> | null = null;
export const presetPosG3 = () => (PRESET_POS ??= presetPositions(presetsG3, parseG3));

export function G3View({ step, input, aux }: ViewProps<G3Input, G3State, GraphAux>) {
  const s = step.state;
  if (!s.n) return <p className="text-sm">{step.message}</p>;
  const { nodeRoles, edgeRoles } = splitRoles(step.marks);
  const badges: Record<number, string> = {};
  for (let v = 1; v <= s.n; v++) if (s.dist[v] >= 0) badges[v] = `${s.dist[v]} · ${s.cnt[v]}c`;
  const pos = positionsFor(input.n, input.edges, aux, presetPosG3());
  const maxD = Math.max(...s.dist);
  const layers = Array.from({ length: maxD + 1 }, (_, d) => s.dist.map((x, v) => (x === d ? v : 0)).filter((v) => v > 0));
  return (
    <div className="space-y-3">
      <GraphView n={s.n} edges={s.edges} directed={false} weighted={false} pos={pos} nodeRoles={nodeRoles} edgeRoles={edgeRoles} badges={badges} title={`Đồ thị vô hướng ${s.n} đỉnh, nguồn ${s.s}; nhãn: khoảng cách · số cách`} />
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <p className="mb-1 text-sm font-semibold">Hàng đợi (đầu bên trái)</p>
          <div className="flex min-h-9 flex-wrap gap-1 rounded border p-1.5 font-mono text-sm">
            {s.queue.map((x, i) => (
              <span key={i} className="rounded border px-1.5" style={i === 0 ? { background: 'var(--r-dang-xet-f)', borderColor: 'var(--r-dang-xet-s)' } : undefined}>
                {x}
                <sub className="text-muted">{s.dist[x]}</sub>
              </span>
            ))}
            {!s.queue.length && <span className="text-muted">rỗng</span>}
          </div>
        </div>
        <div>
          <p className="mb-1 text-sm font-semibold">Các lớp khoảng cách</p>
          <div className="space-y-0.5 text-sm">
            {layers.map((ls, d) => (
              <div key={d}>
                <span className="text-muted">lớp {d}: </span>
                <span className="font-mono">{ls.join(' ')}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

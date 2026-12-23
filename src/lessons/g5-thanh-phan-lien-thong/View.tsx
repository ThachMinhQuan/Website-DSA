import type { ViewProps } from '../../components/sim-types';
import { GraphView } from '../../renderers/GraphView';
import { positionsFor, presetPositions, splitRoles, type GraphAux } from '../_do-thi/kit';
import { parseG5, presetsG5, type G5Input, type G5State } from './trace';

let PRESET_POS: ReturnType<typeof presetPositions> | null = null;
export const presetPosG5 = () => (PRESET_POS ??= presetPositions(presetsG5, parseG5));

export function G5View({ step, input, aux }: ViewProps<G5Input, G5State, GraphAux>) {
  const s = step.state;
  if (!s.n) return <p className="text-sm">{step.message}</p>;
  const { nodeRoles, edgeRoles } = splitRoles(step.marks);
  const badges: Record<number, string> = {};
  for (let v = 1; v <= s.n; v++) if (s.color[v]) badges[v] = `màu ${s.color[v]}`;
  const pos = positionsFor(input.n, input.edges, aux, presetPosG5());
  return (
    <div className="space-y-3">
      <GraphView n={s.n} edges={s.edges} directed={false} weighted={false} pos={pos} nodeRoles={nodeRoles} edgeRoles={edgeRoles} badges={badges} title={`Đồ thị vô hướng ${s.n} đỉnh; nhãn là màu (số hiệu thành phần)`} />
      <div className="grid gap-4 sm:grid-cols-[auto_minmax(0,1fr)]">
        <div>
          <p className="mb-1 text-sm font-semibold">Ngăn xếp</p>
          <div className="flex min-h-9 w-24 flex-col-reverse gap-1 rounded border p-1.5">
            {s.stack.map((x, i) => (
              <span key={i} className="rounded border px-2 text-center font-mono text-sm">
                {x}
              </span>
            ))}
            {!s.stack.length && <span className="text-center text-sm text-muted">rỗng</span>}
          </div>
        </div>
        <div className="text-sm">
          <p className="mb-1 font-semibold">Các thành phần</p>
          {Array.from({ length: s.k }, (_, i) => (
            <div key={i}>
              <span className="text-muted">màu {i + 1}: </span>
              <span className="font-mono">
                {s.color
                  .map((c, v) => (c === i + 1 ? v : 0))
                  .filter((v) => v > 0)
                  .join(' ')}
              </span>
              {s.sizes[i] !== undefined && <span className="text-muted"> ({s.sizes[i]} đỉnh)</span>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

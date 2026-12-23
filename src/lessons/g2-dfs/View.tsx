import type { ViewProps } from '../../components/sim-types';
import { GraphView } from '../../renderers/GraphView';
import { positionsFor, presetPositions, splitRoles, type GraphAux } from '../_do-thi/kit';
import { parseG2, presetsG2, type G2Input, type G2State } from './trace';

let PRESET_POS: ReturnType<typeof presetPositions> | null = null;
export const presetPosG2 = () => (PRESET_POS ??= presetPositions(presetsG2, parseG2));

const NAMES = ['cây', 'ngược', 'xuôi', 'chéo'];

export function G2View({ step, input, aux }: ViewProps<G2Input, G2State, GraphAux>) {
  const s = step.state;
  if (!s.n) return <p className="text-sm">{step.message}</p>;
  const { nodeRoles, edgeRoles } = splitRoles(step.marks);
  const badges: Record<number, string> = {};
  for (let v = 1; v <= s.n; v++) if (s.tin[v]) badges[v] = `${s.tin[v]}/${s.tout[v] || '·'}`;
  const pos = positionsFor(input.n, input.edges, aux, presetPosG2());
  return (
    <div className="space-y-3">
      <GraphView n={s.n} edges={s.edges} directed weighted={false} pos={pos} nodeRoles={nodeRoles} edgeRoles={edgeRoles} badges={badges} title={`Đồ thị có hướng ${s.n} đỉnh; nhãn trên đỉnh là tin/tout`} />
      <div className="grid gap-4 sm:grid-cols-[auto_minmax(0,1fr)]">
        <div>
          <p className="mb-1 text-sm font-semibold">Ngăn xếp (đỉnh trên cùng ở trên)</p>
          <div className="flex min-h-10 w-24 flex-col-reverse gap-1 rounded border p-1.5">
            {s.stack.map((x, i) => (
              <span key={i} className="rounded border px-2 text-center font-mono text-sm" style={i === s.stack.length - 1 ? { background: 'var(--r-dang-xet-f)', borderColor: 'var(--r-dang-xet-s)' } : undefined}>
                {x}
              </span>
            ))}
            {!s.stack.length && <span className="text-center text-sm text-muted">rỗng</span>}
          </div>
        </div>
        <div>
          <p className="mb-1 text-sm font-semibold">Loại cạnh</p>
          <div className="flex flex-wrap gap-1 font-mono text-sm">
            {s.edges.map((e, k) => (
              <span key={k} className="rounded border px-1.5" style={s.cls[k] ? undefined : { opacity: 0.5 }}>
                {e.u}→{e.v}: {s.cls[k] || '?'}
              </span>
            ))}
          </div>
          <p className="mt-2 text-sm">
            {NAMES.map((nm, i) => (
              <span key={nm} className="mr-3">
                <span className="text-muted">{nm} </span>
                <span className="font-mono">{s.counts[i]}</span>
              </span>
            ))}
          </p>
        </div>
      </div>
    </div>
  );
}

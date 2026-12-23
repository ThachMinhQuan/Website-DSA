import type { ViewProps } from '../../components/sim-types';
import { GraphView } from '../../renderers/GraphView';
import { positionsFor, presetPositions, splitRoles, type GraphAux } from '../_do-thi/kit';
import { parseG15, presetsG15, type G15Input, type G15State } from './trace';

let PRESET_POS: ReturnType<typeof presetPositions> | null = null;
export const presetPosG15 = () => (PRESET_POS ??= presetPositions(presetsG15, parseG15));

const chip = (role: string) => ({ background: `var(--r-${role}-f)`, borderColor: `var(--r-${role}-s)` });

export function G15View({ step, input, aux }: ViewProps<G15Input, G15State, GraphAux>) {
  const s = step.state;
  if (!s.n) return <p className="text-sm">{step.message}</p>;
  const { nodeRoles, edgeRoles } = splitRoles(step.marks);
  const badges: Record<number, string> = {};
  for (let v = 1; v <= s.n; v++) badges[v] = `gốc ${s.root[v]}`;
  const pos = positionsFor(input.n, input.edges, aux, presetPosG15());
  return (
    <div className="space-y-3">
      <GraphView n={s.n} edges={s.edges} directed={false} pos={pos} nodeRoles={nodeRoles} edgeRoles={edgeRoles} badges={badges} title={`${s.n} làng; nhãn trên đỉnh là gốc DSU của nhóm`} />
      <div>
        <p className="mb-1 text-sm font-semibold">Cạnh theo chi phí tăng dần</p>
        <div className="flex flex-wrap gap-1 font-mono text-sm">
          {s.order.map((k, i) => {
            const e = s.edges[k];
            const st = s.status[k];
            const style = i === s.cur ? chip('dang-xet') : st === 'chon' ? chip('da-chot') : st === 'loai' ? { opacity: 0.5, textDecoration: 'line-through' } : undefined;
            return (
              <span key={k} className="rounded border px-1.5" style={style}>
                {e.u}–{e.v}: {e.w}
              </span>
            );
          })}
        </div>
      </div>
      <p className="text-sm">
        <span className="text-muted">Tổng chi phí đã chọn: </span>
        <span className="font-mono">{s.total}</span>
        <span className="text-muted"> ({s.chosen}/{s.n - 1} cạnh)</span>
      </p>
    </div>
  );
}

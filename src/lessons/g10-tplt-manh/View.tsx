import type { ViewProps } from '../../components/sim-types';
import { GraphView } from '../../renderers/GraphView';
import { positionsFor, presetPositions, splitRoles, type GraphAux } from '../_do-thi/kit';
import { parseG10, presetsG10, type G10Input, type G10State } from './trace';

let PRESET_POS: ReturnType<typeof presetPositions> | null = null;
export const presetPosG10 = () => (PRESET_POS ??= presetPositions(presetsG10, parseG10));

export function G10View({ step, input, aux }: ViewProps<G10Input, G10State, GraphAux>) {
  const s = step.state;
  if (!s.n) return <p className="text-sm">{step.message}</p>;
  const { nodeRoles, edgeRoles } = splitRoles(step.marks);
  const badges: Record<number, string> = {};
  for (let v = 1; v <= s.n; v++) {
    if (s.comp[v]) badges[v] = s.label.length ? `TP ${s.label[s.comp[v]]}` : `TP#${s.comp[v]}`;
    else if (s.num[v]) badges[v] = `${s.num[v]}/${s.low[v]}`;
  }
  const pos = positionsFor(input.n, input.edges, aux, presetPosG10());
  const groups = new Map<number, number[]>();
  for (let v = 1; v <= s.n; v++) if (s.comp[v]) groups.set(s.comp[v], [...(groups.get(s.comp[v]) ?? []), v]);
  return (
    <div className="space-y-3">
      <GraphView n={s.n} edges={s.edges} directed weighted={false} pos={pos} nodeRoles={nodeRoles} edgeRoles={edgeRoles} badges={badges} title={`Đồ thị báo tin ${s.n} người; nhãn là num/low, sau khi tách là thành phần`} />
      <div className="grid gap-2 text-sm sm:grid-cols-2">
        <div>
          <span className="text-muted">stk Tarjan (đáy → đỉnh): </span>
          <span className="font-mono">{s.stk.length ? s.stk.join(' ') : 'rỗng'}</span>
        </div>
        <div>
          <span className="text-muted">Thành phần{s.label.length ? ' (đã đánh số lại)' : ' theo thứ tự tách'}: </span>
          <span className="font-mono">
            {groups.size
              ? [...groups.entries()]
                  .map(([c, vs]) => [s.label.length ? s.label[c] : c, vs] as const)
                  .sort((a, b) => a[0] - b[0])
                  .map(([c, vs]) => `${c}: {${vs.join(', ')}}`)
                  .join('  ')
              : '–'}
          </span>
        </div>
      </div>
      {s.sources >= 0 && (
        <p className="text-sm">
          <span className="text-muted">Số thành phần nguồn (không có cạnh vào): </span>
          <span className="font-mono">{s.sources}</span>
        </p>
      )}
    </div>
  );
}

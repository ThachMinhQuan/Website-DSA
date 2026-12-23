import type { ViewProps } from '../../components/sim-types';
import type { Role } from '../../engine/types';
import { GraphView } from '../../renderers/GraphView';
import { GridView } from '../../renderers/GridView';
import { positionsFor, presetPositions, splitRoles, type GraphAux } from '../_do-thi/kit';
import { parseH10, presetsH10, type H10Input, type H10State } from './trace';

let PRESET_POS: ReturnType<typeof presetPositions> | null = null;
export const presetPosH10 = () => (PRESET_POS ??= presetPositions(presetsH10, parseH10));

export function H10View({ step, input, aux }: ViewProps<H10Input, H10State, GraphAux>) {
  const s = step.state;
  if (!s.n) return <p className="text-sm">{step.message}</p>;
  const { nodeRoles, edgeRoles } = splitRoles(step.marks);
  const cells = new Map<string, Role>();
  for (let k = 0; k <= s.K; k++) for (let v = 1; v <= s.n; v++) if (s.done[k][v]) cells.set(`${k},${v - 1}`, 'da-chot');
  for (const m of step.marks) {
    if (!m.target.startsWith('cell:')) continue;
    const [k, v] = m.target.slice(5).split(',').map(Number);
    cells.set(`${k},${v - 1}`, m.role);
  }
  const pos = positionsFor(input.n, input.edges, aux, presetPosH10());
  const ids = Array.from({ length: s.n }, (_, i) => i + 1);
  return (
    <div className="space-y-3">
      <GraphView n={s.n} edges={s.edges} directed={false} weighted pos={pos} nodeRoles={nodeRoles} edgeRoles={edgeRoles} title={`${s.n} thành phố, số trên cạnh là giá vé; có ${s.K} phiếu miễn phí`} />
      <GridView
        values={Array.from({ length: s.K + 1 }, (_, k) => ids.map((v) => (s.dist[k][v] === null ? '∞' : String(s.dist[k][v]))))}
        roles={cells}
        rowHeaders={Array.from({ length: s.K + 1 }, (_, k) => `${k} phiếu`)}
        colHeaders={ids.map(String)}
        cellW={44}
        title="dist[k][v]: chi phí ít nhất tới v khi đã dùng k phiếu (mỗi hàng là một lớp)"
      />
      <p className="text-sm">
        <span className="text-muted">Heap (chi phí, lớp, thành phố): </span>
        <span className="font-mono">{s.heap.length ? s.heap.map(([d, k, v]) => `(${d},${k},${v})`).join(' ') : 'rỗng'}</span>
      </p>
    </div>
  );
}

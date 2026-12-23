import type { ViewProps } from '../../components/sim-types';
import type { Role } from '../../engine/types';
import { GraphView } from '../../renderers/GraphView';
import { GridView } from '../../renderers/GridView';
import { positionsFor, presetPositions, splitRoles, type GraphAux } from '../_do-thi/kit';
import { parseG19, presetsG19, type G19Input, type G19State } from './trace';

let PRESET_POS: ReturnType<typeof presetPositions> | null = null;
export const presetPosG19 = () => (PRESET_POS ??= presetPositions(presetsG19, parseG19));

export function G19View({ step, input, aux }: ViewProps<G19Input, G19State, GraphAux>) {
  const s = step.state;
  if (!s.n) return <p className="text-sm">{step.message}</p>;
  const { nodeRoles, edgeRoles } = splitRoles(step.marks);
  const cellRoles = new Map<string, Role>();
  for (const m of step.marks) {
    if (!m.target.startsWith('cell:')) continue;
    const [r, c] = m.target.slice(5).split(',').map(Number);
    cellRoles.set(`${r - 1},${c - 1}`, m.role);
  }
  const cols = s.phase === 1 ? s.greedy : s.color;
  const badges: Record<number, string> = {};
  cols.forEach((c, i) => {
    if (c) badges[i + 1] = `màu ${c}`;
  });
  const pos = positionsFor(input.n, input.edges, aux, presetPosG19());
  return (
    <div className="space-y-3">
      <GraphView n={s.n} edges={s.edges} directed={false} weighted={false} pos={pos} nodeRoles={nodeRoles} edgeRoles={edgeRoles} badges={badges} title={`${s.n} trạm phát sóng; nhãn là tần số (màu) đang gán`} />
      <GridView
        values={[s.greedy.map((c) => (c ? String(c) : '')), s.color.map((c) => (c ? String(c) : ''))]}
        roles={cellRoles}
        rowHeaders={['tham lam', s.k ? `k = ${s.k}` : 'quay lui']}
        colHeaders={s.greedy.map((_, i) => String(i + 1))}
        cellW={40}
        title={s.phase === 1 ? 'Bước 1: tô tham lam theo thứ tự đỉnh 1..n' : `Bước 2: quay lui với tối đa ${s.k} màu (tham lam dùng ${s.ub})`}
      />
    </div>
  );
}

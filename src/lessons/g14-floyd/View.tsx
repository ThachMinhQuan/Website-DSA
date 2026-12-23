import type { ViewProps } from '../../components/sim-types';
import type { Role } from '../../engine/types';
import { GraphView } from '../../renderers/GraphView';
import { GridView } from '../../renderers/GridView';
import { positionsFor, presetPositions, splitRoles, type GraphAux } from '../_do-thi/kit';
import { parseG14, presetsG14, showD, type G14Input, type G14State } from './trace';

let PRESET_POS: ReturnType<typeof presetPositions> | null = null;
export const presetPosG14 = () => (PRESET_POS ??= presetPositions(presetsG14, parseG14));

export function G14View({ step, input, aux }: ViewProps<G14Input, G14State, GraphAux>) {
  const s = step.state;
  if (!s.n) return <p className="text-sm">{step.message}</p>;
  const { nodeRoles, edgeRoles } = splitRoles(step.marks);
  const cellRoles = new Map<string, Role>();
  for (const m of step.marks) {
    if (!m.target.startsWith('cell:')) continue;
    const [i, j] = m.target.slice(5).split(',').map(Number);
    cellRoles.set(`${i - 1},${j - 1}`, m.role);
  }
  const pos = positionsFor(input.n, input.edges, aux, presetPosG14());
  const idx = Array.from({ length: s.n }, (_, i) => i + 1);
  return (
    <div className="space-y-3">
      <div className="space-y-3">
        <GraphView n={s.n} edges={s.edges} directed pos={pos} nodeRoles={nodeRoles} edgeRoles={edgeRoles} title={`Bản đồ ${s.n} điểm du lịch, đường một chiều có chi phí`} />
        <GridView
          values={idx.map((i) => idx.map((j) => showD(s.d[i][j])))}
          roles={cellRoles}
          rowHeaders={idx.map((i) => `từ ${i}`)}
          colHeaders={idx.map((j) => `tới ${j}`)}
          cellW={46}
          title={s.k ? `Bảng d khi xét trung gian k = ${s.k}: hàng ${s.k} và cột ${s.k} viền đôi` : 'Bảng khoảng cách d'}
        />
      </div>
      {s.answers.length > 0 && (
        <p className="text-sm">
          <span className="text-muted">Trả lời: </span>
          <span className="font-mono">{s.queries.map(([u, v], t) => `${u}→${v}: ${s.answers[t]}`).join(', ')}</span>
        </p>
      )}
    </div>
  );
}

import type { ViewProps } from '../../components/sim-types';
import { GraphView } from '../../renderers/GraphView';
import { positionsFor, presetPositions, splitRoles, type GraphAux } from '../_do-thi/kit';
import { parseH16, presetsH16, type H16Input, type H16State } from './trace';

let PRESET_POS: ReturnType<typeof presetPositions> | null = null;
export const presetPosH16 = () => (PRESET_POS ??= presetPositions(presetsH16, parseH16));

export function H16View({ step, input, aux }: ViewProps<H16Input, H16State, GraphAux>) {
  const s = step.state;
  if (!s.n) return <p className="text-sm">{step.message}</p>;
  const { nodeRoles, edgeRoles } = splitRoles(step.marks);
  const pos = positionsFor(input.n, input.edges, aux, presetPosH16());
  // Cáp đang có dữ liệu chảy thì vẽ mũi tên theo chiều chảy; cáp rỗng vẽ theo thứ tự nhập.
  const shown = s.edges.map((e, k) => (s.net[k] < 0 ? { u: e.v, v: e.u, w: e.w } : e));
  const edgeLabels = s.edges.map((e, k) => `${Math.abs(s.net[k])}/${e.w}`);
  const badges: Record<number, string> = {};
  for (let v = 1; v <= s.n; v++) badges[v] = s.level[v] >= 0 ? `lớp ${s.level[v]}` : '–';
  badges[s.s] = `s · lớp ${Math.max(0, s.level[s.s])}`;
  badges[s.t] = `t${s.level[s.t] >= 0 ? ` · lớp ${s.level[s.t]}` : ''}`;
  return (
    <div className="space-y-3">
      <GraphView n={s.n} edges={shown} directed pos={pos} nodeRoles={nodeRoles} edgeRoles={edgeRoles} edgeLabels={edgeLabels} badges={badges} title={`Cáp hai chiều; nhãn là lượng đang chảy/băng thông, mũi tên theo chiều chảy; đỉnh chấm mờ là ngõ cụt của pha`} />
      <div className="grid gap-2 text-sm sm:grid-cols-3">
        <div>
          <span className="text-muted">Pha: </span>
          <span className="font-mono">{s.phase}</span>
        </div>
        <div>
          <span className="text-muted">Đường đang dò: </span>
          <span className="font-mono">{s.path.join(' → ')}</span>
        </div>
        <div>
          <span className="text-muted">Tổng luồng: </span>
          <span className="font-mono font-bold">{s.total}</span>
        </div>
      </div>
    </div>
  );
}

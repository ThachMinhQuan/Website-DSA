import type { ViewProps } from '../../components/sim-types';
import { GraphView } from '../../renderers/GraphView';
import { positionsFor, presetPositions, splitRoles, type GraphAux } from '../_do-thi/kit';
import { parseH17, presetsH17, type H17Input, type H17State } from './trace';

let PRESET_POS: ReturnType<typeof presetPositions> | null = null;
export const presetPosH17 = () => (PRESET_POS ??= presetPositions(presetsH17, parseH17));

export function H17View({ step, input, aux }: ViewProps<H17Input, H17State, GraphAux>) {
  const s = step.state;
  if (!s.n) return <p className="text-sm">{step.message}</p>;
  const { nodeRoles, edgeRoles } = splitRoles(step.marks);
  const pos = positionsFor(input.n, input.edges, aux, presetPosH17());
  const edgeLabels = s.edges.map((e, k) => `${s.flow[k]}/${e.w}`);
  const badges: Record<number, string> = { 1: 'dịch' };
  badges[s.n] = 'thủ đô';
  if (s.sideKnown) for (let v = 1; v <= s.n; v++) if (s.inS[v] && v !== 1) badges[v] = 'S';
  return (
    <div className="space-y-3">
      <GraphView n={s.n} edges={s.edges} directed pos={pos} nodeRoles={nodeRoles} edgeRoles={edgeRoles} edgeLabels={edgeLabels} badges={badges} title="Tuyến một chiều; nhãn là luồng/chi phí; tuyến chấm mờ đã đầy; tuyến viền dày là tuyến phải đóng" />
      <div className="grid gap-2 text-sm sm:grid-cols-3">
        <div>
          <span className="text-muted">Tổng luồng: </span>
          <span className="font-mono font-bold">{s.total}</span>
        </div>
        <div>
          <span className="text-muted">Phía S: </span>
          <span className="font-mono">{s.sideKnown ? s.inS.flatMap((b, v) => (b ? [v] : [])).join(' ') : 'chưa tính'}</span>
        </div>
        <div>
          <span className="text-muted">Tuyến đóng: </span>
          <span className="font-mono">{s.cut.length ? s.cut.map((i) => `#${i + 1}`).join(' ') : '–'}</span>
        </div>
      </div>
    </div>
  );
}

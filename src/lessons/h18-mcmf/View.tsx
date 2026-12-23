import type { ViewProps } from '../../components/sim-types';
import { GraphView } from '../../renderers/GraphView';
import { EMPTY_AUX, positionsFor, presetPositions, splitRoles } from '../_do-thi/kit';
import { parseH18, presetsH18, type H18Input, type H18State } from './trace';
import type { ParseResult } from '../../engine/types';
import type { GEdge } from '../../renderers/graph';

const asGraph = (t: string): ParseResult<{ n: number; edges: GEdge[] }> => {
  const r = parseH18(t);
  return r.ok ? { ok: true, value: { n: r.value.n, edges: r.value.es.map((e) => ({ u: e.u, v: e.v, w: e.c })) } } : r;
};
let PRESET_POS: ReturnType<typeof presetPositions> | null = null;
const presetPos = () => (PRESET_POS ??= presetPositions(presetsH18, asGraph));

export function H18View({ step }: ViewProps<H18Input, H18State, undefined>) {
  const s = step.state;
  if (!s.n) return <p className="text-sm">{step.message}</p>;
  const { nodeRoles, edgeRoles } = splitRoles(step.marks);
  const pos = positionsFor(s.n, s.edges, EMPTY_AUX, presetPos());
  const edgeLabels = s.edges.map((e, k) => `${s.flow[k]}/${e.w} ×${s.cost[k]}`);
  const badges: Record<number, string> = {};
  for (let v = 1; v <= s.n; v++) if (s.dist[v] !== null) badges[v] = `d=${s.dist[v]}`;
  return (
    <div className="space-y-3">
      <GraphView n={s.n} edges={s.edges} directed pos={pos} nodeRoles={nodeRoles} edgeRoles={edgeRoles} edgeLabels={edgeLabels} badges={badges} title="Nhãn tuyến: đang chở/sức chở ×cước mỗi tấn; nhãn kho: cước rẻ nhất từ kho 1 trong lượt SPFA hiện tại" />
      <div className="grid gap-2 text-sm sm:grid-cols-3">
        <div>
          <span className="text-muted">Lượt: </span>
          <span className="font-mono">{s.round}</span>
        </div>
        <div>
          <span className="text-muted">Đã chở: </span>
          <span className="font-mono font-bold">{s.sent}</span>
        </div>
        <div>
          <span className="text-muted">Tổng cước: </span>
          <span className="font-mono font-bold">{s.total}</span>
        </div>
      </div>
    </div>
  );
}

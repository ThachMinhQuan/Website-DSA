import type { ViewProps } from '../../components/sim-types';
import { GraphView } from '../../renderers/GraphView';
import type { Positions } from '../../renderers/graph';
import { splitRoles } from '../_do-thi/kit';
import type { H13Input, H13State } from './trace';

/** Cột trái: các bạn; cột phải: các việc. */
function layout(n: number, k: number): Positions {
  const pos: Positions = {};
  const col = (cnt: number, i: number) => (cnt > 1 ? 50 + (i * 300) / (cnt - 1) : 200);
  for (let i = 0; i < n; i++) pos[i + 1] = { x: 150, y: col(n, i) };
  for (let j = 0; j < k; j++) pos[n + j + 1] = { x: 490, y: col(k, j) };
  return pos;
}

export function H13View({ step }: ViewProps<H13Input, H13State, undefined>) {
  const s = step.state;
  if (!s.n) return <p className="text-sm">{step.message}</p>;
  const { nodeRoles, edgeRoles } = splitRoles(step.marks);
  const labels: Record<number, string> = {};
  for (let i = 1; i <= s.n; i++) labels[i] = `${i}`;
  for (let j = 1; j <= s.k; j++) labels[s.n + j] = `V${j}`;
  return (
    <div className="space-y-3">
      <GraphView n={s.n + s.k} edges={s.edges} directed={false} weighted={false} pos={layout(s.n, s.k)} labels={labels} nodeRoles={nodeRoles} edgeRoles={edgeRoles} title={`Trái: ${s.n} bạn; phải: ${s.k} việc (V1..V${s.k}); cạnh viền dày là cặp đã ghép, viền gạch là đường đang thử`} />
      <div className="grid gap-2 text-sm sm:grid-cols-2">
        <div>
          <span className="text-muted">Đường đang thử (bạn): </span>
          <span className="font-mono">{s.st.length ? s.st.join(' → ') : '–'}</span>
        </div>
        <div>
          <span className="text-muted">Ghép ({s.matched} cặp): </span>
          <span className="font-mono">{s.ml.slice(1).map((v, i) => `${i + 1}–${v ? `V${v}` : '·'}`).join('  ')}</span>
        </div>
      </div>
    </div>
  );
}

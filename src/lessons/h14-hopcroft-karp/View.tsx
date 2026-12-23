import type { ViewProps } from '../../components/sim-types';
import { GraphView } from '../../renderers/GraphView';
import type { Positions } from '../../renderers/graph';
import { splitRoles } from '../_do-thi/kit';
import type { H14Input, H14State } from './trace';

/** Cột trái: các hàng H1..HR; cột phải: các cột C1..CC. */
function layout(R: number, C: number): Positions {
  const pos: Positions = {};
  const col = (cnt: number, i: number) => (cnt > 1 ? 55 + (i * 300) / (cnt - 1) : 200);
  for (let i = 0; i < R; i++) pos[i + 1] = { x: 160, y: col(R, i) };
  for (let j = 0; j < C; j++) pos[R + j + 1] = { x: 480, y: col(C, j) };
  return pos;
}

export function H14View({ step }: ViewProps<H14Input, H14State, undefined>) {
  const s = step.state;
  if (!s.R) return <p className="text-sm">{step.message}</p>;
  const { nodeRoles, edgeRoles } = splitRoles(step.marks);
  const labels: Record<number, string> = {};
  const badges: Record<number, string> = {};
  for (let i = 1; i <= s.R; i++) {
    labels[i] = `H${i}`;
    if (s.dist[i] >= 0) badges[i] = `lớp ${s.dist[i]}`;
  }
  for (let j = 1; j <= s.C; j++) labels[s.R + j] = `C${j}`;
  const z = [...s.zl.flatMap((b, i) => (b ? [`H${i}`] : [])), ...s.zr.flatMap((b, i) => (b ? [`C${i}`] : []))];
  return (
    <div className="space-y-3">
      <GraphView n={s.R + s.C} edges={s.edges} directed={false} weighted={false} pos={layout(s.R, s.C)} labels={labels} nodeRoles={nodeRoles} edgeRoles={edgeRoles} badges={badges} title="Mỗi ô rác (r, c) là cạnh Hr–Cc; cạnh viền dày là cặp đã ghép; nhãn trên hàng là lớp BFS của pha hiện tại" />
      <div className="grid gap-2 text-sm sm:grid-cols-3">
        <div>
          <span className="text-muted">Pha: </span>
          <span className="font-mono">{s.phase}</span>
          <span className="text-muted">, số cặp: </span>
          <span className="font-mono">{s.matched}</span>
        </div>
        <div>
          <span className="text-muted">Đường DFS: </span>
          <span className="font-mono">{s.st.length ? s.st.map((x) => `H${x}`).join(' → ') : '–'}</span>
        </div>
        <div>
          <span className="text-muted">Z (König): </span>
          <span className="font-mono">{z.length ? z.join(' ') : '–'}</span>
        </div>
      </div>
    </div>
  );
}

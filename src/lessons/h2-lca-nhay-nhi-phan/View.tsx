import type { ViewProps } from '../../components/sim-types';
import type { Role } from '../../engine/types';
import { GridView } from '../../renderers/GridView';
import { tidyLayout, TreeView, type TreeEdge, type TreeNode } from '../../renderers/TreeView';
import type { H2Input, H2State } from './trace';

export function H2View({ step }: ViewProps<H2Input, H2State, undefined>) {
  const s = step.state;
  if (!s.n) return <p className="text-sm">{step.message}</p>;
  const n = s.n;
  const nodeRole = new Map<number, Role>();
  const cells = new Map<string, Role>();
  for (const m of step.marks) {
    if (m.target.startsWith('v:')) nodeRole.set(Number(m.target.slice(2)), m.role);
    else if (m.target.startsWith('cell:')) {
      const [k, v] = m.target.slice(5).split(',').map(Number);
      cells.set(`${k},${v - 1}`, m.role);
    } else if (m.target.startsWith('row:')) {
      const k = Number(m.target.slice(4));
      for (let v = 1; v <= n; v++) cells.set(`${k},${v - 1}`, m.role);
    }
  }
  const children = new Map<number, number[]>();
  for (let v = 2; v <= n; v++) children.set(s.par[v], [...(children.get(s.par[v]) ?? []), v]);
  const lay = tidyLayout(1, children);
  const nodes: TreeNode[] = [];
  const edges: TreeEdge[] = [];
  for (let v = 1; v <= n; v++) {
    const p = lay.get(v) ?? { x: 0, depth: 0 };
    nodes.push({ id: v, x: p.x, depth: p.depth, label: String(v), sub: `sâu ${s.depth[v]}`, role: nodeRole.get(v) });
    if (v !== 1) edges.push({ from: s.par[v], to: v });
  }
  const ids = Array.from({ length: n }, (_, i) => i + 1);
  const rows = Array.from({ length: s.LOG }, (_, k) => k);
  return (
    <div className="space-y-3">
      <TreeView nodes={nodes} edges={edges} slotW={50} levelH={58} nodeW={46} nodeH={38} title="Cây gia phả, gốc 1" />
      <GridView
        values={rows.map((k) => ids.map((v) => (s.up[k] ? String(s.up[k][v]) : '')))}
        roles={cells}
        rowHeaders={rows.map((k) => `2^${k}`)}
        colHeaders={ids.map(String)}
        cellW={34}
        cellH={30}
        title="Bảng up[k][v]: tổ tiên cách v đúng 2^k bậc"
      />
      {s.answers.length > 0 && (
        <p className="text-sm">
          <span className="text-muted">Đã in: </span>
          <span className="font-mono">{s.answers.join(', ')}</span>
        </p>
      )}
    </div>
  );
}

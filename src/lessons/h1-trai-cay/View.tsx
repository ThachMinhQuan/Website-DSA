import type { ViewProps } from '../../components/sim-types';
import type { Role } from '../../engine/types';
import { GridView } from '../../renderers/GridView';
import { TreeView, type TreeEdge, type TreeNode } from '../../renderers/TreeView';
import { treeLayout } from '../_cay/kit';
import type { H1Input, H1State } from './trace';

export function H1View({ step }: ViewProps<H1Input, H1State, undefined>) {
  const s = step.state;
  if (!s.n) return <p className="text-sm">{step.message}</p>;
  const n = s.n;
  const role = new Map<string, Role>();
  for (const m of step.marks) role.set(m.target, m.role);
  const { par, lay } = treeLayout(n, s.edges);
  const nodes: TreeNode[] = [];
  const edges: TreeEdge[] = [];
  for (let v = 1; v <= n; v++) {
    const p = lay.get(v) ?? { x: 0, depth: 0 };
    const sub = s.tin[v] ? (s.tout[v] ? `[${s.tin[v]},${s.tout[v]}]` : `[${s.tin[v]},…`) : '';
    nodes.push({ id: v, x: p.x, depth: p.depth, label: String(v), sub, role: role.get(`v:${v}`) ?? (s.tin[v] ? 'da-chot' : undefined) });
    if (v !== 1) edges.push({ from: par[v], to: v, role: s.tin[v] ? 'da-chot' : undefined });
  }
  const at = new Array<number>(n + 1).fill(0); // at[p] = đỉnh có tin = p
  for (let v = 1; v <= n; v++) if (s.tin[v]) at[s.tin[v]] = v;
  const cells = new Map<string, Role>();
  for (const m of step.marks) {
    if (!m.target.startsWith('cell:')) continue;
    const [r, c] = m.target.slice(5).split(',').map(Number);
    cells.set(`${r},${c}`, m.role);
  }
  const pos = Array.from({ length: n }, (_, k) => k + 1);
  return (
    <div className="space-y-3">
      <TreeView nodes={nodes} edges={edges} slotW={60} levelH={70} nodeW={56} nodeH={40} title="Cây, gốc 1; dưới mỗi đỉnh ghi [tin, tout]" />
      <GridView
        values={[pos.map((p) => (at[p] ? String(at[p]) : '')), pos.map((p) => (s.phase === 'hoi' && at[p] ? String(s.a[at[p]]) : ''))]}
        roles={cells}
        rowHeaders={['đỉnh', 'điểm']}
        colHeaders={pos.map(String)}
        cellW={42}
        title="Mảng sau khi trải: ô p chứa đỉnh có tin = p"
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

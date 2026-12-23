import type { ViewProps } from '../../components/sim-types';
import type { Role } from '../../engine/types';
import { GridView } from '../../renderers/GridView';
import { TreeView, type TreeEdge, type TreeNode } from '../../renderers/TreeView';
import { treeLayout } from '../_cay/kit';
import type { H6Input, H6State } from './trace';

export function H6View({ step }: ViewProps<H6Input, H6State, undefined>) {
  const s = step.state;
  if (!s.n) return <p className="text-sm">{step.message}</p>;
  const n = s.n;
  const role = new Map<string, Role>();
  const cells = new Map<string, Role>();
  for (const m of step.marks) {
    if (m.target.startsWith('cell:')) {
      const p = Number(m.target.slice(5));
      cells.set(`0,${p}`, m.role);
      cells.set(`1,${p}`, m.role);
    } else role.set(m.target, m.role);
  }
  const { par, lay } = treeLayout(n, s.edges);
  const nodes: TreeNode[] = [];
  const edges: TreeEdge[] = [];
  for (let v = 1; v <= n; v++) {
    const p = lay.get(v) ?? { x: 0, depth: 0 };
    nodes.push({ id: v, x: p.x, depth: p.depth, label: `${v}`, sub: s.pos[v] >= 0 ? `pos ${s.pos[v]}` : `sz=${s.sz[v]}`, role: role.get(`v:${v}`) });
    if (v !== 1) edges.push({ from: par[v], to: v, role: s.heavy[par[v]] === v ? 'da-chot' : undefined });
  }
  const at = new Array<number>(n).fill(0);
  for (let v = 1; v <= n; v++) if (s.pos[v] >= 0) at[s.pos[v]] = v;
  const cols = Array.from({ length: n }, (_, i) => i);
  return (
    <div className="space-y-3">
      <TreeView nodes={nodes} edges={edges} slotW={60} levelH={64} nodeW={56} nodeH={40} title="Cây trạm gác, gốc 1; cạnh nặng viền đôi, nối thành chuỗi" />
      <GridView
        values={[cols.map((p) => (at[p] ? String(at[p]) : '')), cols.map((p) => (at[p] ? String(s.a[at[p]]) : ''))]}
        roles={cells}
        rowHeaders={['trạm', 'mức']}
        colHeaders={cols.map(String)}
        cellW={40}
        title="Mảng theo pos: mỗi chuỗi nặng là một đoạn liên tiếp (cây phân đoạn max dựng trên mảng này)"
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

import type { ViewProps } from '../../components/sim-types';
import type { Role } from '../../engine/types';
import { GridView } from '../../renderers/GridView';
import { TreeView, type TreeEdge, type TreeNode } from '../../renderers/TreeView';
import { treeLayout } from '../_cay/kit';
import type { H7Input, H7State } from './trace';

export function H7View({ step }: ViewProps<H7Input, H7State, undefined>) {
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
    const sub = s.level[v] ? `tầng ${s.level[v]}` : s.depth[v] >= 0 ? `sâu ${s.depth[v]}` : '';
    nodes.push({ id: v, x: p.x, depth: p.depth, label: String(v), sub, role: role.get(`v:${v}`) ?? (s.level[v] ? 'loai' : undefined) });
    if (v !== 1) edges.push({ from: par[v], to: v, role: s.level[v] || s.level[par[v]] ? 'loai' : undefined });
  }
  const idx = s.cnt.map((_, i) => i);
  return (
    <div className="space-y-3">
      <TreeView nodes={nodes} edges={edges} slotW={60} levelH={64} nodeW={56} nodeH={40} title={`Cây n = ${s.n}, K = ${s.K}; đỉnh đã gỡ ghi tầng của nó trong cây trọng tâm`} />
      {s.cnt.length > 0 && (
        <GridView values={[s.cnt.map(String)]} rowHeaders={['cnt']} colHeaders={idx.map((i) => `sâu ${i}`)} cellW={46} title="cnt[d]: số đỉnh ở độ sâu d (tính từ trọng tâm) trong các mảnh đã duyệt" />
      )}
      <p className="text-sm">
        <span className="text-muted">Số cặp đã đếm: </span>
        <span className="font-mono">{s.ans}</span>
      </p>
    </div>
  );
}

import type { ViewProps } from '../../components/sim-types';
import type { Role } from '../../engine/types';
import { TreeView, type TreeEdge, type TreeNode } from '../../renderers/TreeView';
import { treeLayout } from '../_cay/kit';
import type { H4Input, H4State } from './trace';

export function H4View({ step }: ViewProps<H4Input, H4State, undefined>) {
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
    nodes.push({ id: v, x: p.x, depth: p.depth, label: String(v), sub: s.sub[v], role: role.get(`v:${v}`) });
    if (v !== 1) edges.push({ from: par[v], to: v, role: role.get(`e:${Math.min(v, par[v])}-${Math.max(v, par[v])}`) });
  }
  return (
    <div className="space-y-3">
      <TreeView nodes={nodes} edges={edges} slotW={62} levelH={66} nodeW={58} nodeH={40} title="Cây các khu dân cư (vẽ với gốc 1)" />
      <p className="text-sm">
        <span className="text-muted">Tâm: </span>
        <span className="font-mono">{s.centers.join(', ') || '–'}</span>
        <span className="text-muted ml-6">Trọng tâm: </span>
        <span className="font-mono">{s.cents.join(', ') || '–'}</span>
      </p>
    </div>
  );
}

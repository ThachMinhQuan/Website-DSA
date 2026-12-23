import type { ViewProps } from '../../components/sim-types';
import type { Role } from '../../engine/types';
import { tidyLayout, TreeView, type TreeEdge, type TreeNode } from '../../renderers/TreeView';
import { treeLayout } from '../_cay/kit';
import type { H8Input, H8State } from './trace';

export function H8View({ step }: ViewProps<H8Input, H8State, undefined>) {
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
    nodes.push({ id: v, x: p.x, depth: p.depth, label: String(v), sub: `tin ${s.tin[v]}`, role: role.get(`v:${v}`) });
    if (v !== 1) edges.push({ from: par[v], to: v });
  }
  // cây ảo
  const built = s.nodes.length > 0 && (s.nodes.length === 1 || s.nodes.slice(1).every((v) => s.vpar[v] !== undefined));
  let vNodes: TreeNode[] = [];
  const vEdges: TreeEdge[] = [];
  if (s.nodes.length) {
    const children = new Map<number, number[]>();
    for (const v of s.nodes.slice(1)) if (s.vpar[v] !== undefined) children.set(s.vpar[v], [...(children.get(s.vpar[v]) ?? []), v]);
    const vl = tidyLayout(s.nodes[0], children);
    vNodes = s.nodes
      .filter((v) => vl.has(v))
      .map((v) => {
        const p = vl.get(v) as { x: number; depth: number };
        const len = s.vpar[v] !== undefined ? `↑${s.dep[v] - s.dep[s.vpar[v]]}` : 'gốc';
        const c = s.cnt[v] !== undefined ? ` c=${s.cnt[v]}` : '';
        return { id: v, x: p.x, depth: p.depth, label: String(v), sub: `${len}${c}`, role: role.get(`v:${v}`) ?? (s.keys.includes(v) ? 'dang-xet' : 'so-sanh') };
      });
    for (const v of s.nodes.slice(1)) if (s.vpar[v] !== undefined) vEdges.push({ from: s.vpar[v], to: v });
  }
  return (
    <div className="space-y-3">
      <TreeView nodes={nodes} edges={edges} slotW={52} levelH={58} nodeW={48} nodeH={38} title="Cây gốc 1 (đỉnh khoá viền đậm, LCA thêm vào viền gạch)" />
      {vNodes.length > 0 && (
        <div>
          <p className="text-sm text-muted">Cây ảo{built ? '' : ' (đang dựng)'}: ↑d là độ dài cạnh ảo lên cha, c là số đỉnh khoá phía dưới</p>
          <TreeView nodes={vNodes} edges={vEdges} slotW={64} levelH={58} nodeW={60} nodeH={38} title="Cây ảo" />
        </div>
      )}
      {s.answers.length > 0 && (
        <p className="text-sm">
          <span className="text-muted">Đã in: </span>
          <span className="font-mono">{s.answers.join(', ')}</span>
        </p>
      )}
    </div>
  );
}

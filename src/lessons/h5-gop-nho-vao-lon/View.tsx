import type { ViewProps } from '../../components/sim-types';
import type { Role } from '../../engine/types';
import { TreeView, type TreeEdge, type TreeNode } from '../../renderers/TreeView';
import { treeLayout } from '../_cay/kit';
import type { H5Input, H5State } from './trace';

export function H5View({ step }: ViewProps<H5Input, H5State, undefined>) {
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
    nodes.push({ id: v, x: p.x, depth: p.depth, label: String(v), sub: `màu ${s.col[v]}`, role: role.get(`v:${v}`) ?? (s.ans[v] ? 'da-chot' : undefined) });
    if (v !== 1) edges.push({ from: par[v], to: v, role: s.sets[v] === null ? 'da-chot' : undefined });
  }
  const live = Array.from({ length: n }, (_, i) => i + 1).filter((v) => s.sets[v]);
  return (
    <div className="space-y-3">
      <TreeView nodes={nodes} edges={edges} slotW={62} levelH={64} nodeW={58} nodeH={40} title="Cây gốc 1, dưới mỗi đỉnh là màu của nó" />
      <div className="prose-ctq">
        <table>
          <thead>
            <tr>
              <th>Đỉnh</th>
              <th>Tập màu đang giữ</th>
              <th>Đáp án</th>
            </tr>
          </thead>
          <tbody>
            {live.map((v) => (
              <tr key={v} style={role.get(`v:${v}`) === 'dang-xet' ? { fontWeight: 650 } : undefined}>
                <td>{v}</td>
                <td className="font-mono">{`{${(s.sets[v] as number[]).join(', ')}}`}</td>
                <td>{s.ans[v] || ''}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-sm">
        <span className="text-muted">Tổng số màu đã chuyển: </span>
        <span className="font-mono">{s.moves}</span>
        {s.ans.some(Boolean) && (
          <>
            <span className="text-muted ml-6">Đáp án: </span>
            <span className="font-mono">{s.ans.slice(1).map((x) => x || '·').join(' ')}</span>
          </>
        )}
      </p>
    </div>
  );
}

import type { ViewProps } from '../../components/sim-types';
import type { Role } from '../../engine/types';
import { GridView } from '../../renderers/GridView';
import { TreeView, type TreeEdge, type TreeNode } from '../../renderers/TreeView';
import { treeLayout } from '../_cay/kit';
import type { H3Input, H3State } from './trace';

export function H3View({ step }: ViewProps<H3Input, H3State, undefined>) {
  const s = step.state;
  if (!s.n) return <p className="text-sm">{step.message}</p>;
  const n = s.n;
  const nodeRole = new Map<number, Role>();
  const cells = new Map<string, Role>();
  const width = 2 * n - 1;
  for (const m of step.marks) {
    if (m.target.startsWith('v:')) nodeRole.set(Number(m.target.slice(2)), m.role);
    else if (m.target.startsWith('cell:')) {
      const [r, c] = m.target.slice(5).split(',').map(Number);
      cells.set(`${r},${c}`, m.role);
      if (r === 0) cells.set(`1,${c}`, m.role);
    } else if (m.target.startsWith('row:')) {
      const r = Number(m.target.slice(4));
      for (let c = 0; c < width; c++) cells.set(`${r},${c}`, m.role);
    }
  }
  const { par, lay } = treeLayout(
    n,
    s.edges.map(([u, v]) => [u, v] as [number, number]),
  );
  const nodes: TreeNode[] = [];
  const edges: TreeEdge[] = [];
  for (let v = 1; v <= n; v++) {
    const p = lay.get(v) ?? { x: 0, depth: 0 };
    nodes.push({ id: v, x: p.x, depth: p.depth, label: String(v), sub: `d=${s.dist[v]}`, role: nodeRole.get(v) });
    if (v !== 1) edges.push({ from: par[v], to: v });
  }
  const cols = Array.from({ length: width }, (_, i) => i);
  const values = [cols.map((i) => (i < s.tour.length ? String(s.tour[i]) : '')), cols.map((i) => (i < s.tour.length ? String(s.dep[s.tour[i]]) : '')), ...s.sp.map((row) => cols.map((i) => (i < row.length ? String(row[i]) : '')))];
  const heads = ['tour', 'sâu', ...s.sp.map((_, k) => `2^${k + 1}`)];
  const lengths = s.edges.map(([u, v, w]) => `${u}–${v}: ${w}`).join(', ');
  return (
    <div className="space-y-3">
      <TreeView nodes={nodes} edges={edges} slotW={62} levelH={64} nodeW={58} nodeH={40} title="Mạng ống, gốc 1; d là tổng độ dài từ gốc" />
      <p className="text-xs text-muted">Độ dài ống: {lengths || 'không có'}</p>
      <GridView values={values} roles={cells} rowHeaders={heads} colHeaders={cols.map(String)} cellW={34} cellH={30} title="Dãy Euler, độ sâu và các hàng của bảng thưa (đỉnh nông nhất trong khối 2^k ô)" />
      {s.answers.length > 0 && (
        <p className="text-sm">
          <span className="text-muted">Đã in: </span>
          <span className="font-mono">{s.answers.join(', ')}</span>
        </p>
      )}
    </div>
  );
}

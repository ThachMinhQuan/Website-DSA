import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import { TreeView, type TreeEdge, type TreeNode } from '../../renderers/TreeView';
import type { F16Input, F16State } from './trace';

const SLOT = 58;

export function F16View({ step }: ViewProps<F16Input, F16State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  if (!s.n) return <p className="text-sm">{step.message}</p>;
  const nodes: TreeNode[] = [];
  const edges: TreeEdge[] = [];
  const walk = (node: number, l: number, r: number, depth: number) => {
    const debt = s.lz[node];
    nodes.push({
      id: node,
      x: (l - 1 + (r - 1)) / 2,
      depth,
      label: String(s.sum[node]),
      sub: debt ? `nợ${debt > 0 ? '+' : ''}${debt}` : `[${l},${r}]`,
      role: rm.get(`node:${node}`) ?? (debt ? 'so-sanh' : undefined),
    });
    if (l === r) return;
    const mid = (l + r) >> 1;
    edges.push({ from: node, to: 2 * node });
    edges.push({ from: node, to: 2 * node + 1 });
    walk(2 * node, l, mid, depth + 1);
    walk(2 * node + 1, mid + 1, r, depth + 1);
  };
  walk(1, 1, s.n, 0);
  const opText = (o: { t: number; l: number; r: number; x: number }) => (o.t === 1 ? `cộng [${o.l},${o.r}] ${o.x >= 0 ? '+' : ''}${o.x}` : `tổng [${o.l},${o.r}]`);
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-1.5 text-sm">
        {s.ops.map((o, i) => (
          <span
            key={i}
            className="rounded border px-1.5 py-0.5 font-mono"
            style={i === s.cur ? { background: 'var(--r-dang-xet-f)', borderColor: 'var(--r-dang-xet-s)' } : i < s.cur ? { opacity: 0.5 } : undefined}
          >
            {opText(o)}
          </span>
        ))}
      </div>
      <TreeView nodes={nodes} edges={edges} slotW={SLOT} nodeW={56} nodeH={40} levelH={58} minSlots={s.n} title="Cây phân đoạn: số lớn là tổng của nút; nút viền gạch đang giữ nợ (dòng nhỏ ghi số nợ thay cho đoạn)" />
      <p className="text-sm">
        <span className="text-muted">Đã in: </span>
        <span className="font-mono">{s.out.length ? s.out.join(' | ') : 'chưa có'}</span>
      </p>
    </div>
  );
}

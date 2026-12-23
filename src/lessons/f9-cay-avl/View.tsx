import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import type { Role } from '../../engine/types';
import { TreeView, type TreeEdge, type TreeNode } from '../../renderers/TreeView';
import type { F9Input, F9State } from './trace';

export function F9View({ step }: ViewProps<F9Input, F9State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  if (!s.ops.length) return <p className="text-sm">{step.message}</p>;
  // hoành độ = thứ hạng của khoá: phép xoay giữ nguyên thứ tự giữa nên nút chỉ đổi tầng, không đổi cột
  const rank = new Map(s.slots.map((k, i) => [k, i]));
  const nodes: TreeNode[] = [];
  const edges: TreeEdge[] = [];
  const onPath = new Set(s.path);
  const h = (u: number) => (u ? s.ht[u] : 0);
  const walk = (u: number, d: number) => {
    if (!u) return;
    const bf = h(s.lc[u]) - h(s.rc[u]);
    const role: Role | undefined = rm.get(`v:${u}`) ?? (Math.abs(bf) >= 2 ? 'loai' : undefined);
    nodes.push({ id: u, x: rank.get(s.key[u]) ?? 0, depth: d, label: String(s.key[u]), sub: `${bf > 0 ? '+' : bf < 0 ? '−' : ''}${Math.abs(bf)}`, role });
    for (const c of [s.lc[u], s.rc[u]]) {
      if (!c) continue;
      edges.push({ from: u, to: c, role: onPath.has(u) && onPath.has(c) ? 'so-sanh' : undefined });
      walk(c, d + 1);
    }
  };
  walk(s.root, 0);
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-1.5 text-sm">
        {s.ops.map((o, i) => (
          <span
            key={i}
            className="rounded border px-1.5 py-0.5 font-mono"
            style={i === s.cur ? { background: 'var(--r-dang-xet-f)', borderColor: 'var(--r-dang-xet-s)' } : i < s.cur ? { opacity: 0.5 } : undefined}
          >
            {o.t === 1 ? '+' : '?'}
            {o.x}
          </span>
        ))}
      </div>
      {nodes.length ? (
        <TreeView nodes={nodes} edges={edges} slotW={44} levelH={60} nodeW={40} nodeH={40} title="Cây AVL (số nhỏ: hệ số cân bằng = cao trái − cao phải)" />
      ) : (
        <p className="rounded border border-dashed p-6 text-center text-sm text-muted">Cây rỗng</p>
      )}
      <p className="text-sm">
        <span className="text-muted">Chiều cao: </span>
        <span className="font-mono">{h(s.root)}</span>
        <span className="text-muted"> · Đã in: </span>
        <span className="font-mono">{s.out.length ? s.out.join(' | ') : 'chưa có'}</span>
      </p>
    </div>
  );
}

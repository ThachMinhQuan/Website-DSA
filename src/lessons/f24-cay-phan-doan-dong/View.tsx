import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import { TreeView, tidyLayout, type TreeEdge, type TreeNode } from '../../renderers/TreeView';
import type { F24Input, F24State } from './trace';

export function F24View({ step }: ViewProps<F24Input, F24State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  if (!s.M) return <p className="text-sm">{step.message}</p>;
  const children = new Map<number, number[]>();
  // con còn thiếu được thay bằng một "con ma" (số hiệu âm, không vẽ) để con duy nhất lệch đúng về phía trái/phải
  for (let u = 1; u < s.S.length; u++) {
    const [l, r] = s.ch[u];
    children.set(u, l || r ? [l || -(2 * u), r || -(2 * u + 1)] : []);
  }
  const lay = tidyLayout(1, children);
  const nodes: TreeNode[] = [];
  const edges: TreeEdge[] = [];
  for (const [u, p] of lay) {
    if (u < 0) continue;
    nodes.push({ id: u, x: p.x, depth: p.depth, label: String(s.S[u]), sub: s.lo[u] === s.hi[u] ? `ô ${s.lo[u]}` : `${s.lo[u]}–${s.hi[u]}`, role: rm.get(`v:${u}`) });
    for (const v of children.get(u) ?? []) if (v > 0) edges.push({ from: u, to: v });
  }
  const opText = (o: { t: number; a: number; b: number }) => (o.t === 1 ? `${o.b >= 0 ? '+' : ''}${o.b} tại ${o.a}` : `tổng [${o.a},${o.b}]`);
  const made = s.S.length - 1;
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
      <TreeView nodes={nodes} edges={edges} slotW={56} nodeW={52} nodeH={38} levelH={48} minSlots={4} title={`Chỉ các nút đã được tạo; số trên nút là tổng, số dưới là đoạn quản lý trong miền [1, ${s.M}]`} />
      <p className="text-sm">
        <span className="text-muted">Đã tạo </span>
        <span className="font-mono">{made}</span>
        <span className="text-muted"> nút; cây đầy đủ trên [1, {s.M}] cần </span>
        <span className="font-mono">{2 * s.M - 1}</span>
        <span className="text-muted">. Các điểm: </span>
        <span className="font-mono">{s.pts.length ? s.pts.map(([p, v]) => `${p}:${v}`).join('  ') : 'chưa có'}</span>
      </p>
      <p className="text-sm">
        <span className="text-muted">Đã in: </span>
        <span className="font-mono">{s.out.length ? s.out.join(' | ') : 'chưa có'}</span>
      </p>
    </div>
  );
}

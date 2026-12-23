import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import type { Role } from '../../engine/types';
import { TreeView, type TreeEdge, type TreeNode } from '../../renderers/TreeView';
import type { F23Input, F23State } from './trace';

export function F23View({ step }: ViewProps<F23Input, F23State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  if (!s.key.length) return <p className="text-sm">{step.message}</p>;
  const nodes: TreeNode[] = [];
  const edges: TreeEdge[] = [];
  // các mảnh xếp liền nhau theo khoá; x = thứ tự giữa (in-order), chừa khe giữa hai mảnh
  let x = 0;
  const walk = (u: number, depth: number) => {
    if (!u) return;
    walk(s.L[u], depth + 1);
    const role: Role | undefined = rm.get(`v:${u}`);
    nodes.push({ id: u, x, depth, label: String(s.key[u]), sub: `ư ${s.pri[u]}`, role });
    x += 1;
    walk(s.R[u], depth + 1);
    if (s.L[u]) edges.push({ from: u, to: s.L[u] });
    if (s.R[u]) edges.push({ from: u, to: s.R[u] });
  };
  s.pieces.forEach((p, i) => {
    if (i) x += 0.6;
    walk(p, 0);
  });
  const opText = (o: { t: number; x: number }) => (o.t === 1 ? `thêm ${o.x}` : o.t === 2 ? `xoá ${o.x}` : `thứ ${o.x}`);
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
      {nodes.length ? (
        <TreeView
          nodes={nodes}
          edges={edges}
          slotW={46}
          nodeW={42}
          nodeH={38}
          levelH={52}
          minSlots={6}
          title={`Treap: khoá tăng dần từ trái sang phải, "ư" là độ ưu tiên (cha luôn lớn hơn con)${s.pieces.length > 1 ? `; đang có ${s.pieces.length} mảnh` : ''}`}
        />
      ) : (
        <p className="text-sm text-muted">Cây đang rỗng.</p>
      )}
      <p className="text-sm">
        <span className="text-muted">Đã in: </span>
        <span className="font-mono">{s.out.length ? s.out.join(' | ') : 'chưa có'}</span>
      </p>
    </div>
  );
}

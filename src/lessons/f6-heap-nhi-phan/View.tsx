import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import type { Role } from '../../engine/types';
import { ArrayView } from '../../renderers/ArrayView';
import { TreeView, type TreeEdge, type TreeNode } from '../../renderers/TreeView';
import { opText, type F6Input, type F6State } from './trace';

export function F6View({ step }: ViewProps<F6Input, F6State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  if (!s.ops.length) return <p className="text-sm">{step.message}</p>;
  // khung cây nhị phân đầy đủ cố định theo cỡ lớn nhất
  const D = Math.floor(Math.log2(s.cap));
  const place = (i: number) => {
    const d = Math.floor(Math.log2(i));
    const p = i - (1 << d);
    return { x: (p + 0.5) * (1 << (D - d)) - 0.5, depth: d };
  };
  const nodes: TreeNode[] = [];
  const edges: TreeEdge[] = [];
  for (let i = 1; i <= s.sz; i++) {
    const { x, depth } = place(i);
    nodes.push({ id: i, x, depth, label: String(s.heap[i]), sub: `ô ${i}`, role: rm.get(`h:${i}`) });
    if (i > 1) edges.push({ from: i >> 1, to: i, role: rm.get(`h:${i}`) && rm.get(`h:${i >> 1}`) ? 'dang-xet' : undefined });
  }
  const roles: (Role | undefined)[] = Array.from({ length: s.sz }, (_, k) => rm.get(`h:${k + 1}`));
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-1 text-sm font-mono" aria-label="Danh sách thao tác">
        {s.ops.map((o, k) => (
          <span
            key={k}
            className="px-2 py-0.5 rounded border"
            style={k === s.op ? { background: 'var(--r-dang-xet-f)', borderColor: 'var(--r-dang-xet-s)' } : { opacity: k < s.op ? 0.5 : 1, borderColor: 'var(--r-chua-xet-s)' }}
          >
            {opText(o)}
          </span>
        ))}
      </div>
      {s.sz > 0 ? (
        <>
          <TreeView nodes={nodes} edges={edges} slotW={s.cap > 8 ? 44 : 56} levelH={62} nodeW={s.cap > 8 ? 40 : 50} nodeH={38} title="Heap dưới dạng cây" />
          <ArrayView values={s.heap.slice(1).map(String)} roles={roles} indexLabel={(k) => String(k + 1)} cell={42} maxScale={1.1} title="Cùng heap đó trong mảng, ô 1..sz" />
          <p className="text-sm text-muted">Ô i có con là ô 2i và 2i + 1, cha là ô i/2. Mỗi cha nhỏ hơn hoặc bằng các con.</p>
        </>
      ) : (
        <p className="text-sm">Heap rỗng.</p>
      )}
      <p className="text-sm">
        Đã in: <span className="font-mono">{s.out.length ? s.out.join(', ') : 'chưa có'}</span>
      </p>
    </div>
  );
}

import type { ViewProps } from '../../components/sim-types';
import type { Role } from '../../engine/types';
import { ArrayView } from '../../renderers/ArrayView';
import { tidyLayout, TreeView, type TreeEdge, type TreeNode } from '../../renderers/TreeView';
import type { E18Input, E18State } from './trace';

export function E18View({ step }: ViewProps<E18Input, E18State, undefined>) {
  const s = step.state;
  if (!s.n) return <p className="text-sm">{step.message}</p>;
  // cây quyết định: mỗi tầng có nhánh '0' và (nếu được) nhánh '1'; chỉ nhánh được chọn đi tiếp
  // bố cục lấy từ cả cây (full) để nút không dời chỗ giữa các bước; chỉ vẽ các tầng đã đi tới
  const all = s.full.length ? s.full : s.branches;
  const shown = s.branches.length;
  const children = new Map<number, number[]>();
  const info = new Map<number, { label: string; sub: string; role?: Role; level: number }>();
  info.set(0, { label: '∅', sub: '', level: 0 });
  let cur = 0;
  let next = 1;
  all.forEach((b, i) => {
    const last = i === shown - 1;
    const role = (bit: '0' | '1'): Role => (b.pick !== bit ? 'loai' : s.done ? 'ket-qua' : last ? 'dang-xet' : 'da-chot');
    const z = next++;
    info.set(z, { label: '0', sub: b.zero, role: role('0'), level: i + 1 });
    const kids = [z];
    let o = -1;
    if (b.one !== null) {
      o = next++;
      info.set(o, { label: '1', sub: b.one, role: role('1'), level: i + 1 });
      kids.push(o);
    }
    children.set(cur, kids);
    cur = b.pick === '0' ? z : o;
  });
  const lay = tidyLayout(0, children);
  const visible = [...info.entries()].filter(([, d]) => d.level <= shown);
  const nodes: TreeNode[] = visible.map(([id, d]) => {
    const p = lay.get(id) ?? { x: 0, depth: 0 };
    return { id, x: p.x, depth: p.depth, label: d.label, sub: d.sub, role: d.role };
  });
  const edges: TreeEdge[] = [];
  for (const [p, ks] of children)
    for (const k of ks) {
      const d = info.get(k);
      if (d && d.level <= shown) edges.push({ from: p, to: k, role: d.role === 'loai' ? undefined : 'da-chot' });
    }
  return (
    <div className="space-y-3">
      <ArrayView values={s.c} indexLabel={(m) => String(m)} cell={s.c.some((x) => x.length > 3) ? 48 : 40} maxScale={1.1} title="c[m]: số xâu tốt dài m" />
      <p className="text-sm">
        Đang xây: <span className="font-mono">{s.s || '∅'}</span>, k = {s.k}
      </p>
      {s.branches.length > 0 && <TreeView nodes={nodes} edges={edges} slotW={52} levelH={52} nodeW={46} nodeH={36} title="Cây quyết định, số dưới mỗi nút là số xâu trong nhánh" />}
      <p className="text-sm text-muted">Số dưới mỗi nút là số xâu tốt trong nhánh đó. Nhánh mờ là nhánh bị bỏ qua (k đã trừ đi số xâu của nó nếu nó nằm bên trái).</p>
    </div>
  );
}

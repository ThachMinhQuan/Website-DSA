import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import type { Role } from '../../engine/types';
import { TreeView, tidyLayout, type TreeEdge, type TreeNode } from '../../renderers/TreeView';
import type { F19Input, F19State } from './trace';

export function F19View({ step }: ViewProps<F19Input, F19State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  if (!s.kids.length) return <p className="text-sm">{step.message}</p>;
  const children = new Map<number, number[]>(s.kids.map((k, u) => [u, k.map(([, v]) => v)]));
  const letter = new Map<number, string>();
  s.kids.forEach((k) => k.forEach(([c, v]) => letter.set(v, c)));
  const lay = tidyLayout(0, children);
  const onPath = new Set(s.path);
  const nodes: TreeNode[] = [];
  const edges: TreeEdge[] = [];
  for (const [u, p] of lay) {
    const role: Role | undefined = rm.get(`v:${u}`) ?? (s.end[u] > 0 ? 'da-chot' : undefined);
    nodes.push({ id: u, x: p.x, depth: p.depth, label: u === 0 ? 'gốc' : (letter.get(u) ?? ''), sub: u === 0 ? undefined : s.end[u] ? `${s.pass[u]}/${s.end[u]}` : `${s.pass[u]}`, role });
    for (const v of children.get(u) ?? []) edges.push({ from: u, to: v, role: onPath.has(u) && onPath.has(v) ? 'so-sanh' : undefined });
  }
  const opText = (o: { t: number; s: string }) => `${['thêm', 'tiền tố', 'đúng từ'][o.t - 1]} ${o.s}`;
  const cur = s.ops[s.cur];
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
      {cur && (
        <p className="font-mono text-lg tracking-widest">
          {[...cur.s].map((ch, i) => (
            <span key={i} style={i < s.pos ? { background: 'var(--r-dang-xet-f)', borderRadius: 3 } : { opacity: 0.55 }}>
              {ch}
            </span>
          ))}
        </p>
      )}
      <TreeView nodes={nodes} edges={edges} slotW={44} nodeW={38} nodeH={38} levelH={54} title="Trie: chữ trên nút là cạnh đi vào; số nhỏ là số từ đi qua (/ số từ kết thúc, viền đôi)" />
      <p className="text-sm">
        <span className="text-muted">Đã in: </span>
        <span className="font-mono">{s.out.length ? s.out.join(' | ') : 'chưa có'}</span>
      </p>
    </div>
  );
}

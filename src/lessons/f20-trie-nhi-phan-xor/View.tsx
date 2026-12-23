import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import type { Role } from '../../engine/types';
import { TreeView, tidyLayout, type TreeEdge, type TreeNode } from '../../renderers/TreeView';
import { bin, type F20Input, type F20State } from './trace';

function Bits({ label, v, bits, cur, done }: { label: string; v: number; bits: number; cur: number; done?: boolean }) {
  return (
    <div className="flex items-center gap-2">
      <span className="w-20 text-sm text-muted">{label}</span>
      <span className="font-mono text-lg tracking-[0.3em]">
        {[...bin(v, bits)].map((ch, k) => {
          const i = bits - 1 - k;
          const style = i === cur ? { background: 'var(--r-dang-xet-f)', outline: '1.5px solid var(--r-dang-xet-s)', borderRadius: 3 } : done === false && i < cur ? { opacity: 0.35 } : undefined;
          return (
            <span key={k} style={style}>
              {ch}
            </span>
          );
        })}
      </span>
      <span className="font-mono text-sm text-muted">= {v}</span>
    </div>
  );
}

export function F20View({ step }: ViewProps<F20Input, F20State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  if (!s.nxt.length) return <p className="text-sm">{step.message}</p>;
  const children = new Map<number, number[]>(s.nxt.map((p, u) => [u, [p[0], p[1]].filter((v) => v > 0)]));
  const edgeBit = new Map<number, number>();
  s.nxt.forEach((p) => {
    if (p[0]) edgeBit.set(p[0], 0);
    if (p[1]) edgeBit.set(p[1], 1);
  });
  const lay = tidyLayout(0, children);
  const onPath = new Set(s.path);
  const nodes: TreeNode[] = [];
  const edges: TreeEdge[] = [];
  for (const [u, p] of lay) {
    const role: Role | undefined = rm.get(`v:${u}`) ?? (onPath.has(u) && u !== 0 ? 'dang-xet' : s.leaf[u] >= 0 ? 'da-chot' : undefined);
    nodes.push({ id: u, x: p.x, depth: p.depth, label: u === 0 ? 'gốc' : String(edgeBit.get(u)), sub: s.leaf[u] >= 0 ? String(s.leaf[u]) : undefined, role });
    for (const v of children.get(u) ?? []) edges.push({ from: u, to: v, role: onPath.has(u) && onPath.has(v) ? 'so-sanh' : undefined });
  }
  const op = s.ops[s.cur];
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-1.5 text-sm">
        {s.ops.map((o, i) => (
          <span
            key={i}
            className="rounded border px-1.5 py-0.5 font-mono"
            style={i === s.cur ? { background: 'var(--r-dang-xet-f)', borderColor: 'var(--r-dang-xet-s)' } : i < s.cur ? { opacity: 0.5 } : undefined}
          >
            {o.t === 1 ? `thêm ${o.x}` : `hỏi ${o.x}`}
          </span>
        ))}
      </div>
      {op && (
        <div className="space-y-1">
          <Bits label="x" v={op.x} bits={s.bits} cur={s.bit} />
          {op.t === 2 && <Bits label="kết quả" v={s.res} bits={s.bits} cur={s.bit} done={false} />}
        </div>
      )}
      <TreeView
        nodes={nodes}
        edges={edges}
        slotW={46}
        nodeW={38}
        nodeH={36}
        levelH={50}
        title={`Trie trên ${s.bits} bit thấp (bit cao nhất ở tầng 1); số trên nút là bit của cạnh đi vào, số nhỏ ở lá là giá trị đã thêm`}
      />
      <p className="text-sm">
        <span className="text-muted">Đã in: </span>
        <span className="font-mono">{s.out.length ? s.out.join(' | ') : 'chưa có'}</span>
      </p>
    </div>
  );
}

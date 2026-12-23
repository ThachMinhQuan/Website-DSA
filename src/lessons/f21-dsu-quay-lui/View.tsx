import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import type { Role } from '../../engine/types';
import { TreeView, tidyLayout, type TreeEdge, type TreeNode } from '../../renderers/TreeView';
import type { F21Input, F21State } from './trace';

export function F21View({ step }: ViewProps<F21Input, F21State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  if (!s.par.length) return <p className="text-sm">{step.message}</p>;
  const n = s.par.length - 1;
  const children = new Map<number, number[]>();
  const roots: number[] = [];
  for (let u = 1; u <= n; u++) {
    if (s.par[u] === u) roots.push(u);
    else children.set(s.par[u], [...(children.get(s.par[u]) ?? []), u]);
  }
  const nodes: TreeNode[] = [];
  const edges: TreeEdge[] = [];
  let off = 0;
  for (const r of roots) {
    const lay = tidyLayout(r, children);
    let w = 0;
    for (const [u, p] of lay) {
      w = Math.max(w, p.x + 1);
      const role: Role | undefined = rm.get(`v:${u}`) ?? (u === r && u !== s.removed ? 'da-chot' : undefined);
      nodes.push({ id: u, x: off + p.x, depth: p.depth, label: String(u), sub: u === r ? `cỡ ${s.sz[u]}` : undefined, role });
      if (u !== r) edges.push({ from: s.par[u], to: u, role: u === s.fresh ? 'ket-qua' : undefined });
    }
    off += w + 0.4;
  }
  const opText = (o: { t: number; u: number; v: number }) => (o.t === 1 ? `nối ${o.u} ${o.v}` : o.t === 2 ? `hỏi ${o.u} ${o.v}` : 'huỷ');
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
      <div className="flex flex-wrap items-start gap-4">
        <div className="min-w-0 flex-1">
          <TreeView nodes={nodes} edges={edges} slotW={46} levelH={56} nodeW={40} nodeH={38} minSlots={6} title="Rừng DSU (không nén): cạnh nối con lên cha, gốc là đại diện" />
        </div>
        <div className="w-40 shrink-0">
          <p className="mb-1 text-sm text-muted">Ngăn xếp lịch sử</p>
          <div className="flex flex-col-reverse gap-1 rounded border p-1.5" style={{ minHeight: 60 }}>
            {s.hist.map((h, i) => (
              <div
                key={i}
                className="rounded border px-1.5 py-0.5 font-mono text-sm"
                style={i === s.top ? { background: 'var(--r-dang-xet-f)', borderColor: 'var(--r-dang-xet-s)' } : undefined}
                title={`từ lần nối ${h.a} ${h.b}`}
              >
                {h.v ? `${h.v} → ${h.u}` : 'không đổi'}
                <span className="ml-1 text-xs text-muted">
                  ({h.a},{h.b})
                </span>
              </div>
            ))}
            {!s.hist.length && <span className="text-sm text-muted">trống</span>}
          </div>
        </div>
      </div>
      <p className="text-sm">
        <span className="text-muted">Đã in: </span>
        <span className="font-mono">{s.out.length ? s.out.join(' | ') : 'chưa có'}</span>
      </p>
    </div>
  );
}

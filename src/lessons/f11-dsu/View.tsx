import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import type { Role } from '../../engine/types';
import { GridView } from '../../renderers/GridView';
import { TreeView, tidyLayout, type TreeEdge, type TreeNode } from '../../renderers/TreeView';
import type { F11Input, F11State } from './trace';

export function F11View({ step }: ViewProps<F11Input, F11State, undefined>) {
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
  // mỗi cây xếp liền nhau, theo số hiệu gốc
  const nodes: TreeNode[] = [];
  const edges: TreeEdge[] = [];
  const fresh = new Set(s.fresh);
  let off = 0;
  for (const r of roots) {
    const lay = tidyLayout(r, children);
    let w = 0;
    for (const [u, p] of lay) {
      w = Math.max(w, p.x + 1);
      const role: Role | undefined = rm.get(`v:${u}`) ?? (u === r ? 'da-chot' : undefined);
      nodes.push({ id: u, x: off + p.x, depth: p.depth, label: String(u), sub: u === r ? `cỡ ${s.sz[u]}` : undefined, role });
      if (u !== r) edges.push({ from: s.par[u], to: u, role: fresh.has(u) ? 'ket-qua' : undefined });
    }
    off += w + 0.4;
  }
  const opText = (o: { t: number; u: number; v: number }) => (o.t === 1 ? `nối ${o.u} ${o.v}` : `hỏi ${o.u} ${o.v}`);
  const cols = Array.from({ length: n }, (_, k) => String(k + 1));
  const roles = new Map<string, Role>();
  for (let u = 1; u <= n; u++) {
    const r = rm.get(`v:${u}`);
    if (r) roles.set(`0,${u - 1}`, r);
  }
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
      <TreeView nodes={nodes} edges={edges} slotW={46} levelH={56} nodeW={40} nodeH={38} title="Rừng DSU: mỗi cây là một nhóm, gốc là đại diện (cạnh nối con lên cha)" />
      <GridView
        values={[s.par.slice(1).map(String), s.par.slice(1).map((p, k) => (p === k + 1 ? String(s.sz[k + 1]) : ''))]}
        roles={roles}
        rowHeaders={['par', 'sz (gốc)']}
        colHeaders={cols}
        cellW={34}
        cellH={28}
        title="Mảng par và cỡ cây"
      />
      <p className="text-sm">
        <span className="text-muted">Số nhóm: </span>
        <span className="font-mono">{s.groups}</span>
        <span className="text-muted"> · Đã in: </span>
        <span className="font-mono">{s.out.length ? s.out.join(' | ') : 'chưa có'}</span>
      </p>
    </div>
  );
}

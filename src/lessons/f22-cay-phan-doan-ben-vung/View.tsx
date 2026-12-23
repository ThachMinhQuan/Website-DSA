import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import type { Role } from '../../engine/types';
import { GridView } from '../../renderers/GridView';
import { TreeView, type TreeEdge, type TreeNode } from '../../renderers/TreeView';
import type { F22Input, F22State } from './trace';

function versionTree(s: F22State, root: number, rm: Map<string, Role>, fallback: (u: number) => Role | undefined) {
  const nodes: TreeNode[] = [];
  const edges: TreeEdge[] = [];
  const walk = (u: number, lo: number, hi: number, depth: number) => {
    nodes.push({ id: u, x: (lo - 1 + hi - 1) / 2, depth, label: String(s.S[u]), sub: `#${u}`, role: rm.get(`v:${u}`) ?? fallback(u) });
    if (lo === hi) return;
    const mid = (lo + hi) >> 1;
    edges.push({ from: u, to: s.L[u] }, { from: u, to: s.R[u] });
    walk(s.L[u], lo, mid, depth + 1);
    walk(s.R[u], mid + 1, hi, depth + 1);
  };
  walk(root, 1, s.n, 0);
  return { nodes, edges };
}

export function F22View({ step }: ViewProps<F22Input, F22State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  if (!s.n) return <p className="text-sm">{step.message}</p>;
  const fresh = new Set(s.fresh);
  const oldT = versionTree(s, s.oldRoot, rm, () => undefined);
  const newT = s.newRoot >= 0 ? versionTree(s, s.newRoot, rm, (u) => (fresh.has(u) ? 'ket-qua' : 'da-chot')) : null;
  const roles = new Map<string, Role>();
  if (s.cells) {
    const [v, l, r] = s.cells;
    for (let i = l; i <= r; i++) roles.set(`${v},${i - 1}`, s.ops[s.cur]?.t === 1 ? (v !== s.oldVer ? 'ket-qua' : 'dang-xet') : 'so-sanh');
  }
  const opText = (o: { t: number; v: number; a: number; b: number }) => (o.t === 1 ? `bản ${o.v}: a[${o.a}]=${o.b}` : `tổng bản ${o.v} [${o.a},${o.b}]`);
  const tw = { slotW: 50, nodeW: 46, nodeH: 38, levelH: 50, minSlots: s.n };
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
      <TreeView {...oldT} {...tw} title={`Phiên bản ${s.oldVer} (gốc #${s.oldRoot}); số trên nút là tổng đoạn, #k là số hiệu nút`} />
      {newT && <TreeView {...newT} {...tw} title={`Phiên bản mới (gốc #${s.newRoot}): viền dày là nút mới, viền đôi là nút dùng chung với bản cũ`} />}
      <GridView
        values={s.vers.map((v) => v.map(String))}
        roles={roles}
        rowHeaders={s.vers.map((_, k) => `bản ${k}`)}
        colHeaders={Array.from({ length: s.n }, (_, k) => String(k + 1))}
        cellW={40}
        cellH={26}
        title={`Mảng của từng phiên bản: ${s.S.length} nút cho ${s.vers.length} phiên bản (chép cả cây sẽ cần ${s.vers.length * (2 * s.n - 1)})`}
      />
      <p className="text-sm">
        <span className="text-muted">Đã in: </span>
        <span className="font-mono">{s.out.length ? s.out.join(' | ') : 'chưa có'}</span>
      </p>
    </div>
  );
}

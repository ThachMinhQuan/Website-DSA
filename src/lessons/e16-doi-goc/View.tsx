import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import type { Role } from '../../engine/types';
import { GridView } from '../../renderers/GridView';
import { tidyLayout, TreeView, type TreeEdge, type TreeNode } from '../../renderers/TreeView';
import type { E16Input, E16State } from './trace';

export function E16View({ step }: ViewProps<E16Input, E16State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  if (!s.n) return <p className="text-sm">{step.message}</p>;
  const n = s.n;
  const children = new Map<number, number[]>();
  for (const v of s.order) if (v !== 1) children.set(s.par[v], [...(children.get(s.par[v]) ?? []), v]);
  const lay = tidyLayout(1, children);
  const nodes: TreeNode[] = s.order.map((v) => {
    const p = lay.get(v) ?? { x: 0, depth: 0 };
    const sub = s.phase === 'len' ? `${s.sz[v]} · ${s.sub[v]}` : s.ans[v] === null ? '' : `ans ${s.ans[v]}`;
    return { id: v, x: p.x, depth: p.depth, label: String(v), sub, role: rm.get(`v:${v}`) ?? (s.phase !== 'len' && s.ans[v] !== null ? 'da-chot' : undefined) };
  });
  const edges: TreeEdge[] = s.order.filter((v) => v !== 1).map((v) => ({ from: s.par[v], to: v, role: rm.get(`v:${v}`) === 'dang-xet' ? 'dang-xet' : undefined }));
  const ids = Array.from({ length: n }, (_, k) => k + 1);
  const roles = new Map<string, Role>();
  ids.forEach((v, k) => {
    const r = rm.get(`v:${v}`);
    if (r) for (let row = 0; row < 3; row++) roles.set(`${row},${k}`, r);
  });
  const show = (x: number | null) => (x === null ? '' : String(x));
  return (
    <div className="space-y-3">
      <TreeView nodes={nodes} edges={edges} slotW={60} levelH={70} nodeW={56} nodeH={40} title="Cây, gốc 1" />
      <GridView
        values={[ids.map((v) => show(s.sz[v])), ids.map((v) => show(s.sub[v])), ids.map((v) => show(s.ans[v]))]}
        roles={roles}
        rowHeaders={['sz', 'sub', 'ans']}
        colHeaders={ids.map(String)}
        cellW={36}
        cellH={30}
        title="Kích thước cây con, tổng trong cây con, đáp án"
      />
      <p className="text-sm text-muted">
        {s.phase === 'len' ? 'Lượt lên: dưới mỗi đỉnh ghi "sz · sub".' : 'Lượt xuống: dưới mỗi đỉnh ghi tổng khoảng cách khi lấy nó làm gốc.'}
      </p>
    </div>
  );
}

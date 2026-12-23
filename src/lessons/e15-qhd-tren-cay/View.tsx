import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import type { Role } from '../../engine/types';
import { GridView } from '../../renderers/GridView';
import { tidyLayout, TreeView, type TreeEdge, type TreeNode } from '../../renderers/TreeView';
import type { E15Input, E15State } from './trace';

export function E15View({ step }: ViewProps<E15Input, E15State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  if (!s.n) return <p className="text-sm">Tổng lớn nhất: {step.vars['lớn nhất']}</p>;
  const n = s.n;
  const children = new Map<number, number[]>();
  for (const v of s.order) if (v !== 1) children.set(s.par[v], [...(children.get(s.par[v]) ?? []), v]);
  const lay = tidyLayout(1, children);
  const final = s.pick.length > 0;
  const roleOf = (v: number): Role | undefined => rm.get(`v:${v}`) ?? (final ? (s.pick[v] ? undefined : 'loai') : s.sent[v] ? 'da-chot' : undefined);
  const nodes: TreeNode[] = s.order.map((v) => {
    const p = lay.get(v) ?? { x: 0, depth: 0 };
    return { id: v, x: p.x, depth: p.depth, label: String(v), sub: `w ${s.w[v]}`, role: roleOf(v) };
  });
  const edges: TreeEdge[] = s.order.filter((v) => v !== 1).map((v) => ({ from: s.par[v], to: v, role: rm.get(`v:${v}`) === 'dang-xet' ? 'dang-xet' : undefined }));
  const ids = Array.from({ length: n }, (_, k) => k + 1);
  const roles = new Map<string, Role>();
  ids.forEach((v, k) => {
    const r = rm.get(`v:${v}`);
    if (r) {
      roles.set(`0,${k}`, r);
      roles.set(`1,${k}`, r);
    }
  });
  const show = (x: number | null) => (x === null ? '' : String(x));
  const big = Math.max(...s.f1.map((x) => show(x).length), 1);
  return (
    <div className="space-y-3">
      <TreeView nodes={nodes} edges={edges} slotW={58} levelH={70} nodeW={52} nodeH={40} title="Cây, gốc 1" />
      <GridView
        values={[ids.map((v) => show(s.f0[v])), ids.map((v) => show(s.f1[v]))]}
        roles={roles}
        rowHeaders={['f0', 'f1']}
        colHeaders={ids.map(String)}
        cellW={big > 2 ? 40 : 34}
        cellH={30}
        title="f0: không chọn đỉnh, f1: chọn đỉnh (tốt nhất trong cây con)"
      />
      <p className="text-sm text-muted">f0: tốt nhất trong cây con khi không mời đỉnh đó; f1: khi mời.</p>
    </div>
  );
}

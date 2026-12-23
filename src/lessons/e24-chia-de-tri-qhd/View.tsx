import type { ReactNode } from 'react';
import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import type { Role } from '../../engine/types';
import { GridView } from '../../renderers/GridView';
import { tidyLayout, TreeView, type TreeEdge, type TreeNode } from '../../renderers/TreeView';
import type { E24Input, E24State } from './trace';

export function E24View({ step }: ViewProps<E24Input, E24State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  if (!s.n) return <p className="text-sm">{step.message}</p>;
  const { n, k } = s;
  const cols = Array.from({ length: n }, (_, c) => c + 1);
  const show = (x: number | null) => (x === null ? '' : String(x));
  const values: string[][] = [];
  for (let t = 1; t <= k; t++) values.push(cols.map((i) => show(s.dp[t][i])));
  values.push(cols.map((i) => show(s.opt[s.t][i])));
  const roles = new Map<string, Role>();
  for (let t = 1; t <= k; t++)
    cols.forEach((i, c) => {
      const r = rm.get(`g:${t},${i}`);
      if (r) roles.set(`${t - 1},${c}`, r);
    });
  if (s.mid > 0) roles.set(`${k},${s.mid - 1}`, 'dang-xet');
  const arrows: { from: [number, number]; to: [number, number]; role?: Role }[] = [];
  if (s.j > 0 && s.mid > 0) arrows.push({ from: [s.t - 2, s.j - 1], to: [s.t - 1, s.mid - 1], role: 'so-sanh' });
  const big = Math.max(...values.flat().map((x) => x.length), 1);
  // cây lời gọi đệ quy của tầng hiện tại
  const showTree = s.mode === 'chia-de-tri' && s.nodes.length > 0 && s.t >= 2 && step.anchor !== 'in-kq';
  let tree: ReactNode = null;
  if (showTree) {
    const children = new Map<number, number[]>();
    for (const nd of s.nodes) if (nd.parent >= 0) children.set(nd.parent, [...(children.get(nd.parent) ?? []), nd.mid]);
    const lay = tidyLayout(s.nodes[0].mid, children);
    const called = new Set(s.called);
    const nodes: TreeNode[] = s.nodes.map((nd) => {
      const p = lay.get(nd.mid) ?? { x: 0, depth: 0 };
      const role: Role | undefined = nd.mid === s.mid ? 'dang-xet' : nd.opt >= 0 ? 'da-chot' : undefined;
      const sub = nd.opt >= 0 ? `opt ${nd.opt}` : called.has(nd.mid) ? `j ${nd.optl}..${nd.optr}` : '';
      return { id: nd.mid, x: p.x, depth: p.depth, label: `i=${nd.mid}`, sub, role };
    });
    const edges: TreeEdge[] = s.nodes.filter((nd) => nd.parent >= 0).map((nd) => ({ from: nd.parent, to: nd.mid, role: called.has(nd.mid) ? 'da-chot' : undefined }));
    tree = (
      <div>
        <p className="text-sm mb-1">Cây lời gọi của tầng t = {s.t}: mỗi nút tính một dp[t][i] với i là điểm giữa đoạn.</p>
        <TreeView nodes={nodes} edges={edges} slotW={56} levelH={58} nodeW={52} nodeH={38} title="Cây lời gọi chia để trị" />
      </div>
    );
  }
  return (
    <div className="space-y-3">
      <GridView
        values={values}
        roles={roles}
        arrows={arrows}
        rowHeaders={[...Array.from({ length: k }, (_, t) => `t=${t + 1}`), 'opt']}
        colHeaders={cols.map(String)}
        cellW={Math.max(34, big * 9 + 12)}
        cellH={30}
        title="dp[t][i]: chi phí nhỏ nhất chia i việc đầu thành t ca"
      />
      <p className="text-sm text-muted">
        Hàng t: dp[t][i] với i là số việc đầu (cột). Hàng opt: điểm cắt tốt nhất của tầng {s.t} (ca cuối bắt đầu từ việc opt + 1); chú ý nó không giảm từ trái sang.
      </p>
      {tree}
    </div>
  );
}

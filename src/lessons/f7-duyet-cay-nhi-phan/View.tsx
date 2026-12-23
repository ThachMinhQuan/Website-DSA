import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import type { Role } from '../../engine/types';
import { GridView } from '../../renderers/GridView';
import { TreeView, type TreeEdge, type TreeNode } from '../../renderers/TreeView';
import type { F7Input, F7State } from './trace';

export function F7View({ step }: ViewProps<F7Input, F7State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  if (!s.L.length) return <p className="text-sm">{step.message}</p>;
  const n = s.L.length - 1;
  // hoành độ = vị trí trong thứ tự giữa: con trái luôn nằm bên trái, con phải bên phải
  const xOf = new Map<number, number>();
  const depth = new Map<number, number>();
  let cx = 0;
  const walk = (u: number, d: number) => {
    if (!u) return;
    walk(s.L[u], d + 1);
    xOf.set(u, cx++);
    depth.set(u, d);
    walk(s.R[u], d + 1);
  };
  walk(1, 0);
  const onPath = new Set(s.path);
  const queued = new Set(s.queue);
  const done = new Set(s.phase === 'dfs' ? s.post : s.level);
  const roleOf = (u: number): Role | undefined =>
    rm.get(`v:${u}`) ?? (s.phase === 'dfs' && onPath.has(u) ? 'so-sanh' : s.phase === 'bfs' && queued.has(u) ? 'so-sanh' : done.has(u) ? 'da-chot' : undefined);
  const nodes: TreeNode[] = [];
  const edges: TreeEdge[] = [];
  for (let u = 1; u <= n; u++) {
    nodes.push({ id: u, x: xOf.get(u) ?? 0, depth: depth.get(u) ?? 0, label: String(u), role: roleOf(u) });
    for (const c of [s.L[u], s.R[u]]) if (c) edges.push({ from: u, to: c, role: s.phase === 'dfs' && onPath.has(u) && onPath.has(c) ? 'so-sanh' : undefined });
  }
  const rows = [s.pre, s.ino, s.post, s.level];
  const values = rows.map((r) => Array.from({ length: n }, (_, k) => (k < r.length ? String(r[k]) : '')));
  const roles = new Map<string, Role>();
  const cur = step.anchor === 'truoc' ? 0 : step.anchor === 'giua' ? 1 : step.anchor === 'sau' ? 2 : step.anchor === 'muc' ? 3 : -1;
  if (cur >= 0 && rows[cur].length) roles.set(`${cur},${rows[cur].length - 1}`, 'dang-xet');
  return (
    <div className="space-y-3">
      <TreeView nodes={nodes} edges={edges} slotW={44} levelH={58} nodeW={38} nodeH={34} title="Cây nhị phân, gốc 1" />
      <p className="text-sm text-muted">
        {s.phase === 'bfs' ? `Hàng đợi: ${s.queue.length ? s.queue.join(', ') : 'rỗng'} (nút gạch).` : `Ngăn xếp lời gọi (nút gạch): ${s.path.join(' → ') || 'rỗng'}.`}
      </p>
      <GridView values={values} roles={roles} rowHeaders={['trước', 'giữa', 'sau', 'theo mức']} colHeaders={Array.from({ length: n }, (_, k) => String(k + 1))} cellW={32} cellH={28} title="Bốn thứ tự duyệt" />
    </div>
  );
}

import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import type { Role } from '../../engine/types';
import { ArrayView, type Region } from '../../renderers/ArrayView';
import { TreeView, type TreeEdge, type TreeNode } from '../../renderers/TreeView';
import type { E20Input, E20State } from './trace';

const f2 = (x: number | null) => (x === null ? '' : (Math.round(x * 100) / 100).toString());

export function E20View({ step }: ViewProps<E20Input, E20State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  if (!s.n) return <p className="text-sm">{step.message}</p>;
  const { n, k } = s;
  const regions: Region[] = [];
  if (s.s >= 0 && s.s < n) regions.push({ from: s.s + 1, to: s.s + k, label: 'cửa sổ k ô' });
  const roles: (Role | undefined)[] = s.real.map((x, i) => rm.get(`e:${i}`) ?? (i >= n ? 'loai' : x !== null ? 'da-chot' : undefined));
  // cây một lần tung từ tổng s: k nhánh, mỗi nhánh xác suất 1/k
  const showTree = s.s >= 0 && s.s < n;
  const nodes: TreeNode[] = [];
  const edges: TreeEdge[] = [];
  if (showTree) {
    nodes.push({ id: 'goc', x: (k - 1) / 2, depth: 0, label: `s=${s.s}`, sub: s.real[s.s] === null ? '?' : `E≈${f2(s.real[s.s])}`, role: 'dang-xet' });
    for (let d = 1; d <= k; d++) {
      const t = s.s + d;
      nodes.push({ id: d, x: d - 1, depth: 1, label: `+${d}`, sub: t >= n ? 'xong' : `E≈${f2(s.real[t])}`, role: t >= n ? 'loai' : 'so-sanh' });
      edges.push({ from: 'goc', to: d, role: 'so-sanh' });
    }
  }
  return (
    <div className="space-y-3">
      <ArrayView
        values={s.real.map((x) => f2(x))}
        roles={roles}
        regions={regions}
        pointers={s.s >= 0 ? [{ index: s.s, label: 's' }] : []}
        indexLabel={(i) => String(i)}
        cell={n + k > 16 ? 38 : 46}
        maxScale={1.1}
        title="E[s] (giá trị thực, làm tròn)"
      />
      <p className="text-sm text-muted">Các ô từ s = {n} trở đi là đã đủ tổng, E = 0 (mờ).</p>
      {showTree && (
        <div>
          <p className="text-sm mb-1">Một lần tung từ tổng {s.s}, mỗi nhánh xác suất 1/{k}:</p>
          <TreeView nodes={nodes} edges={edges} slotW={66} levelH={60} nodeW={60} nodeH={38} title="Các khả năng của một lần tung" />
        </div>
      )}
    </div>
  );
}

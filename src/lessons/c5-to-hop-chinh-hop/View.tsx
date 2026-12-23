import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import type { Role } from '../../engine/types';
import { ArrayView } from '../../renderers/ArrayView';
import { tidyLayout, TreeView, type TreeEdge, type TreeNode } from '../../renderers/TreeView';
import { TYPE_NAME, type C5Input, type C5State, type NodeStatus } from './trace';

const STATUS_ROLE: Record<NodeStatus, Role> = { dang: 'dang-xet', xong: 'da-chot', cut: 'loai', la: 'ket-qua' };

export function C5View({ step }: ViewProps<C5Input, C5State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  const children = new Map<number, number[]>();
  for (const nd of s.nodes) if (nd.parent >= 0) children.set(nd.parent, [...(children.get(nd.parent) ?? []), nd.id]);
  const lay = s.nodes.length ? tidyLayout(0, children) : new Map<number, { x: number; depth: number }>();
  const tNodes: TreeNode[] = s.nodes.map((nd) => ({
    id: nd.id,
    x: lay.get(nd.id)?.x ?? 0,
    depth: lay.get(nd.id)?.depth ?? 0,
    label: nd.id === 0 ? 'gốc' : String(nd.v),
    role: rm.get(`node:${nd.id}`) ?? STATUS_ROLE[nd.status],
  }));
  const tEdges: TreeEdge[] = s.nodes.filter((nd) => nd.parent >= 0).map((nd) => ({ from: nd.parent, to: nd.id, role: nd.status === 'dang' ? 'dang-xet' : nd.status === 'cut' ? 'loai' : undefined }));
  const leaves = s.nodes.filter((nd) => !children.has(nd.id)).length;
  return (
    <div className="space-y-3">
      <p className="text-sm text-muted">
        {TYPE_NAME[s.t]}, n = {s.n}, k = {s.k}
        {s.range ? `. Vị trí ${s.pos} thử v trong [${s.range[0]}, ${s.range[1]}]` : ''}
      </p>
      {s.a.length > 0 && (
        <div className="flex flex-wrap gap-6 items-start">
          <ArrayView
            values={s.a.map((x) => x ?? '')}
            roles={s.a.map((x, i) => (i === s.pos ? 'dang-xet' : x === null ? undefined : 'da-chot'))}
            pointers={s.pos >= 0 && s.pos < s.a.length ? [{ index: s.pos, label: 'pos' }] : []}
            cell={44}
            maxScale={1.1}
            title="Cấu hình đang dựng"
          />
          {s.t === 3 && (
            <ArrayView
              values={Array.from({ length: s.n }, (_, i) => i + 1)}
              roles={Array.from({ length: s.n }, (_, i) => (s.used[i + 1] ? 'loai' : undefined))}
              indexLabel={(i) => (s.used[i + 1] ? 'đã dùng' : '')}
              cell={36}
              maxScale={1}
              title="Các số đã dùng"
            />
          )}
        </div>
      )}
      {tNodes.length > 0 && (
        <div className="overflow-x-auto">
          <TreeView nodes={tNodes} edges={tEdges} slotW={Math.max(26, Math.min(40, 900 / Math.max(1, leaves)))} levelH={48} nodeW={26} nodeH={26} title={`Cây quay lui có ${tNodes.length} nút`} />
        </div>
      )}
      <p className="text-sm font-mono break-words">
        Đã in ({s.found.length}): {s.found.length ? s.found.map((x) => `(${x})`).join(' ') : '(chưa có)'}
      </p>
    </div>
  );
}

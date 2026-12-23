import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import type { Role } from '../../engine/types';
import { ArrayView } from '../../renderers/ArrayView';
import { tidyLayout, TreeView, type TreeEdge, type TreeNode } from '../../renderers/TreeView';
import type { C3Input, C3State, NodeStatus } from './trace';

const STATUS_ROLE: Record<NodeStatus, Role> = { dang: 'dang-xet', xong: 'da-chot', cut: 'loai', la: 'ket-qua' };

export function C3View({ step }: ViewProps<C3Input, C3State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  const children = new Map<number, number[]>();
  for (const nd of s.nodes) if (nd.parent >= 0) children.set(nd.parent, [...(children.get(nd.parent) ?? []), nd.id]);
  const lay = s.nodes.length ? tidyLayout(0, children) : new Map<number, { x: number; depth: number }>();
  const tNodes: TreeNode[] = s.nodes.map((nd) => ({
    id: nd.id,
    x: lay.get(nd.id)?.x ?? 0,
    depth: lay.get(nd.id)?.depth ?? 0,
    label: nd.id === 0 ? 'gốc' : nd.bit,
    role: rm.get(`node:${nd.id}`) ?? STATUS_ROLE[nd.status],
  }));
  const tEdges: TreeEdge[] = s.nodes.filter((nd) => nd.parent >= 0).map((nd) => ({ from: nd.parent, to: nd.id, role: nd.status === 'dang' ? 'dang-xet' : nd.status === 'cut' ? 'loai' : undefined }));
  const leaves = s.nodes.filter((nd) => !children.has(nd.id)).length;
  return (
    <div className="space-y-3">
      {s.cur.length > 0 && (
        <ArrayView
          values={s.cur.map((c) => c ?? '')}
          roles={s.cur.map((c, i) => (i === s.pos ? 'dang-xet' : c === null ? undefined : 'da-chot'))}
          pointers={s.pos >= 0 && s.pos < s.cur.length ? [{ index: s.pos, label: 'pos' }] : []}
          cell={44}
          maxScale={1.1}
          title="Dãy đang dựng"
        />
      )}
      {tNodes.length > 0 && (
        <div className="overflow-x-auto">
          <p className="text-sm text-muted mb-1">
            Cây lựa chọn: tầng k là bit thứ k, nhánh trái chọn 0, nhánh phải chọn 1. Lá viền dày là dãy được in{s.strict ? ', nút chấm mờ là nhánh bị cắt' : ''}.
          </p>
          <TreeView nodes={tNodes} edges={tEdges} slotW={Math.max(26, Math.min(40, 900 / Math.max(1, leaves)))} levelH={46} nodeW={24} nodeH={24} title={`Cây lựa chọn có ${tNodes.length} nút`} />
        </div>
      )}
      <p className="text-sm font-mono break-words">
        Đã in ({s.found.length}): {s.found.length ? s.found.join(' ') : '(chưa có)'}
      </p>
    </div>
  );
}

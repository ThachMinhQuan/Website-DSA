import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import type { Role } from '../../engine/types';
import { ArrayView } from '../../renderers/ArrayView';
import { tidyLayout, TreeView, type TreeEdge, type TreeNode } from '../../renderers/TreeView';
import type { C10Input, C10State, NodeStatus } from './trace';

const STATUS_ROLE: Record<NodeStatus, Role | undefined> = { cho: undefined, dang: 'dang-xet', xong: 'da-chot' };

export function C10View({ step }: ViewProps<C10Input, C10State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  const n = s.a.length;
  const roles: (Role | undefined)[] = s.a.map((_, i) => rm.get(`i:${i}`) ?? (i >= s.l && i <= s.r && s.m >= 0 ? 'chua-xet' : undefined));
  const regions =
    s.m >= 0
      ? [
          { from: s.l, to: s.m, label: 'trái' },
          { from: s.m + 1, to: s.r, label: 'phải' },
        ]
      : [];

  const children = new Map<number, number[]>();
  for (const nd of s.nodes) if (nd.parent >= 0) children.set(nd.parent, [...(children.get(nd.parent) ?? []), nd.id]);
  const lay = s.nodes.length ? tidyLayout(0, children) : new Map<number, { x: number; depth: number }>();
  const tNodes: TreeNode[] = s.nodes.map((nd) => ({
    id: nd.id,
    x: lay.get(nd.id)?.x ?? 0,
    depth: lay.get(nd.id)?.depth ?? 0,
    label: nd.l === nd.r ? `${nd.l + 1}` : `${nd.l + 1}..${nd.r + 1}`,
    sub: nd.res === null ? undefined : String(nd.res),
    role: rm.get(`node:${nd.id}`) ?? STATUS_ROLE[nd.status],
  }));
  const tEdges: TreeEdge[] = s.nodes.filter((nd) => nd.parent >= 0).map((nd) => ({ from: nd.parent, to: nd.id, role: nd.status === 'dang' ? 'dang-xet' : undefined }));
  const leaves = s.nodes.filter((nd) => !children.has(nd.id)).length;

  return (
    <div className="space-y-3">
      <ArrayView
        values={s.a}
        roles={roles}
        regions={regions}
        pointers={s.m >= 0 ? [{ index: s.m, label: 'm' }] : []}
        indexLabel={(i) => String(i + 1)}
        cell={n <= 10 ? 46 : 38}
        maxScale={1.1}
        title="Mảng a"
      />
      {tNodes.length > 0 && (
        <div className="overflow-x-auto">
          <p className="text-sm text-muted mb-1">Cây chia để trị: mỗi nút là một đoạn, số nhỏ bên dưới là tổng lớn nhất của đoạn đó (khi đã tính xong).</p>
          <TreeView nodes={tNodes} edges={tEdges} slotW={Math.max(40, Math.min(56, 900 / Math.max(1, leaves)))} levelH={56} nodeW={38} nodeH={24} title={`Cây có ${tNodes.length} lời gọi`} />
        </div>
      )}
    </div>
  );
}

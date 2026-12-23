import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import type { Role } from '../../engine/types';
import { ArrayView } from '../../renderers/ArrayView';
import { tidyLayout, TreeView, type TreeEdge, type TreeNode } from '../../renderers/TreeView';
import type { C11Input, C11State, Kind } from './trace';

const KIND_LABEL: Record<Kind, string> = { goc: '', z0: 'z0 ', z1: 'z1 ', z2: 'z2 ', p: '' };

export function C11View({ step }: ViewProps<C11Input, C11State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  const n = s.a.length;
  // a, b viết từ hàng cao: k chữ số cuối là a0, phần đầu là a1
  const regions = s.k > 0 ? [{ from: 0, to: n - s.k - 1, label: 'a1' }, { from: n - s.k, to: n - 1, label: 'a0' }] : [];
  const regionsB = s.k > 0 ? [{ from: 0, to: n - s.k - 1, label: 'b1' }, { from: n - s.k, to: n - 1, label: 'b0' }] : [];

  const children = new Map<number, number[]>();
  for (const nd of s.nodes) if (nd.parent >= 0) children.set(nd.parent, [...(children.get(nd.parent) ?? []), nd.id]);
  const lay = s.nodes.length ? tidyLayout(0, children) : new Map<number, { x: number; depth: number }>();
  const tNodes: TreeNode[] = s.nodes.map((nd) => ({
    id: nd.id,
    x: lay.get(nd.id)?.x ?? 0,
    depth: lay.get(nd.id)?.depth ?? 0,
    label: `${KIND_LABEL[nd.kind]}${nd.a}·${nd.b}`,
    sub: nd.res ?? undefined,
    role: rm.get(`node:${nd.id}`) ?? ((nd.status === 'dang' ? 'dang-xet' : 'da-chot') as Role),
  }));
  const tEdges: TreeEdge[] = s.nodes.filter((nd) => nd.parent >= 0).map((nd) => ({ from: nd.parent, to: nd.id, role: nd.status === 'dang' ? 'dang-xet' : undefined }));
  const leaves = s.nodes.filter((nd) => !children.has(nd.id)).length;
  const widest = Math.max(4, ...tNodes.map((t) => t.label.length));
  const slotW = widest * 7 + 14;
  const treeW = (Math.max(0, ...tNodes.map((t) => t.x)) + 1) * slotW + 20;

  return (
    <div className="space-y-3">
      {n > 0 && (
        <div className="flex flex-wrap gap-4">
          <div className="min-w-0">
            <ArrayView values={s.a} regions={regions} cell={34} maxScale={1} indexLabel={(i) => `10^${n - 1 - i}`} title="Thừa số thứ nhất (hệ số)" />
          </div>
          <div className="min-w-0">
            <ArrayView values={s.b} regions={regionsB} cell={34} maxScale={1} indexLabel={(i) => `10^${n - 1 - i}`} title="Thừa số thứ hai (hệ số)" />
          </div>
        </div>
      )}
      {tNodes.length > 0 && (
        <div className="overflow-x-auto">
          <p className="text-sm text-muted mb-1">
            Cây lời gọi: mỗi nút ghi hai thừa số, số nhỏ bên dưới là tích. {s.karatsuba ? 'Mỗi nút trong có ba con z0, z2, z1.' : 'Mỗi nút trong có bốn con.'} Phép nhân một chữ số đã dùng:{' '}
            <b>{s.baseMuls}</b>.
          </p>
          <TreeView
            nodes={tNodes}
            edges={tEdges}
            slotW={slotW}
            levelH={58}
            nodeW={widest * 7 + 6}
            nodeH={24}
            title={`Cây có ${tNodes.length} lời gọi, ${leaves} lá`}
            svgStyle={{ minWidth: treeW, maxWidth: treeW * 1.25 }}
          />
        </div>
      )}
    </div>
  );
}

import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import type { Role } from '../../engine/types';
import { ArrayView } from '../../renderers/ArrayView';
import { TreeView, type TreeEdge, type TreeNode } from '../../renderers/TreeView';
import type { E1Input, E1State } from './trace';

export function E1View({ step }: ViewProps<E1Input, E1State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  if (s.note) return <p className="text-sm">{s.note}</p>;

  const fView = s.f.length > 0 && (
    <div className="min-w-0">
      <p className="text-sm text-muted mb-1">{s.mode === 'bang' ? 'Bảng f[i]: số cách lên đúng bậc i' : 'Mảng nhớ: ô trống là chưa tính'}</p>
      <ArrayView
        values={s.f.map((v) => (v === null ? '' : String(v)))}
        roles={s.f.map((v, i) => rm.get(`f:${i}`) ?? (v !== null ? ('da-chot' as Role) : undefined))}
        cell={s.f.length > 24 ? 36 : 44}
        maxScale={1.2}
        title="Mảng f"
      />
    </div>
  );

  if (s.mode === 'bang') return <div className="space-y-2">{fView}</div>;

  const nodes: TreeNode[] = s.nodes.map((nd) => ({
    id: nd.id,
    x: nd.x,
    depth: nd.depth,
    label: `f(${nd.arg})`,
    sub: nd.status === 'nho' ? `nhớ: ${nd.val}` : nd.val !== null ? `= ${nd.val}` : '…',
    role: rm.get(`n:${nd.id}`) ?? (nd.status === 'nho' ? 'da-chot' : nd.status === 'xong' ? 'da-chot' : undefined),
  }));
  const ids = new Set(s.nodes.map((x) => x.id));
  const edges: TreeEdge[] = s.nodes.filter((nd) => nd.parent >= 0 && ids.has(nd.parent)).map((nd) => ({ from: nd.parent, to: nd.id }));
  const maxX = Math.max(0, ...s.nodes.map((x) => x.x));
  const width = 20 + (maxX + 1) * 56;
  return (
    <div className="space-y-3">
      <div className="overflow-x-auto">
        <TreeView nodes={nodes} edges={edges} slotW={56} nodeW={52} nodeH={40} levelH={56} title="Cây lời gọi đệ quy" svgStyle={{ maxWidth: width * 1.25, minWidth: Math.min(width, 420) }} />
      </div>
      {s.mode === 'nho' && fView}
      {s.mode === 'de-quy' && <p className="text-sm text-muted">Nút gạch chéo: gọi lại một đối số đã tính ở nhánh khác.</p>}
    </div>
  );
}

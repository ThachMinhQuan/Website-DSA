import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import type { Role } from '../../engine/types';
import { ArrayView } from '../../renderers/ArrayView';
import { tidyLayout, TreeView, type TreeEdge, type TreeNode } from '../../renderers/TreeView';
import type { C12Input, C12State } from './trace';

export function C12View({ step }: ViewProps<C12Input, C12State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  const n = s.ord.length;
  const inRange = (k: number) => k >= s.l && k < s.r;
  const roles: (Role | undefined)[] = s.ord.map((_, k) => rm.get(`p:${k}`) ?? (s.m >= 0 && inRange(k) ? 'chua-xet' : undefined));
  const regions = s.m >= 0 ? [{ from: s.l, to: s.m - 1, label: 'nửa trái' }, { from: s.m, to: s.r - 1, label: 'nửa phải' }] : [];
  const pointers = [...(s.i >= 0 && s.m >= 0 ? [{ index: s.i, label: 'i' }] : []), ...(s.j >= 0 ? [{ index: s.j, label: 'j' }] : [])];

  // hạng nén của b là lower_bound + 1: giá trị trùng dùng chung hạng đầu, các hạng còn lại luôn 0 nên bỏ
  const ranks = s.cnt.map((_, p) => p).filter((p) => p >= 1 && (p === 1 || s.bvals[p] !== s.bvals[p - 1]));
  const cntVals = ranks.map((p) => s.cnt[p]);
  const cntRoles: (Role | undefined)[] = ranks.map((p) => rm.get(`c:${p}`));

  const children = new Map<number, number[]>();
  for (const nd of s.nodes) if (nd.parent >= 0) children.set(nd.parent, [...(children.get(nd.parent) ?? []), nd.id]);
  const lay = s.nodes.length ? tidyLayout(0, children) : new Map<number, { x: number; depth: number }>();
  const tNodes: TreeNode[] = s.nodes.map((nd) => ({
    id: nd.id,
    x: lay.get(nd.id)?.x ?? 0,
    depth: lay.get(nd.id)?.depth ?? 0,
    label: nd.r - nd.l === 1 ? `${nd.l + 1}` : `${nd.l + 1}..${nd.r}`,
    role: rm.get(`node:${nd.id}`) ?? (nd.status === 'dang' ? 'dang-xet' : nd.status === 'xong' ? 'da-chot' : undefined),
  }));
  const tEdges: TreeEdge[] = s.nodes.filter((nd) => nd.parent >= 0).map((nd) => ({ from: nd.parent, to: nd.id, role: nd.status === 'dang' ? 'dang-xet' : undefined }));

  return (
    <div className="space-y-3">
      {n > 0 && (
        <ArrayView
          values={s.ord.map((k) => `${s.a[k]},${s.b[k]}`)}
          roles={roles}
          regions={regions}
          pointers={pointers}
          indexLabel={(k) => `#${s.ord[k] + 1}`}
          cell={52}
          maxScale={1}
          title="Các điểm theo thứ tự hiện tại (a,b); nhãn dưới là chỉ số ban đầu"
        />
      )}
      <div className="flex flex-wrap gap-4">
        {cntVals.length > 0 && (
          <div className="min-w-0">
            <ArrayView values={cntVals} roles={cntRoles} indexLabel={(k) => `b=${s.bvals[ranks[k]]}`} cell={40} maxScale={1} title="Số điểm nửa trái đang trong cây Fenwick, theo b" />
          </div>
        )}
        <div className="min-w-0">
          <ArrayView values={s.ans} indexLabel={(k) => `#${k + 1}`} cell={36} maxScale={1} title="Đáp án hiện tại của từng điểm" />
        </div>
      </div>
      {tNodes.length > 0 && (
        <div className="overflow-x-auto">
          <TreeView nodes={tNodes} edges={tEdges} slotW={44} levelH={44} nodeW={40} nodeH={22} title="Cây chia đôi theo chỉ số" />
        </div>
      )}
    </div>
  );
}

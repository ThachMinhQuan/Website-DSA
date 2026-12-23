import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import type { Role } from '../../engine/types';
import { GridView } from '../../renderers/GridView';
import { tidyLayout, TreeView, type TreeEdge, type TreeNode } from '../../renderers/TreeView';
import type { C9Input, C9State, NodeStatus } from './trace';

const STATUS_ROLE: Record<NodeStatus, Role> = { dang: 'dang-xet', xong: 'da-chot', cut: 'loai', la: 'chua-xet', best: 'ket-qua' };

export function C9View({ step }: ViewProps<C9Input, C9State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  const n = s.n;
  const hasMin = s.minOut.length === n;

  const values: string[][] = s.c.map((row, i) => [...row.map((v, j) => (i === j ? '–' : String(v))), ...(hasMin ? [String(s.minOut[i])] : [])]);
  const roles = new Map<string, Role>();
  for (let k = 0; k + 1 < s.path.length; k++) roles.set(`${s.path[k]},${s.path[k + 1]}`, 'da-chot');
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      const m = rm.get(`c:${i},${j}`);
      if (m) roles.set(`${i},${j}`, m);
    }
    const mm = rm.get(`min:${i}`);
    if (mm) roles.set(`${i},${n}`, mm);
  }

  const children = new Map<number, number[]>();
  for (const nd of s.nodes) if (nd.parent >= 0) children.set(nd.parent, [...(children.get(nd.parent) ?? []), nd.id]);
  const lay = s.nodes.length ? tidyLayout(0, children) : new Map<number, { x: number; depth: number }>();
  const tNodes: TreeNode[] = s.nodes.map((nd) => ({
    id: nd.id,
    x: lay.get(nd.id)?.x ?? 0,
    depth: lay.get(nd.id)?.depth ?? 0,
    label: String(nd.city + 1),
    sub: nd.sub || undefined,
    role: rm.get(`node:${nd.id}`) ?? STATUS_ROLE[nd.status],
  }));
  const tEdges: TreeEdge[] = s.nodes.filter((nd) => nd.parent >= 0).map((nd) => ({ from: nd.parent, to: nd.id, role: nd.status === 'dang' ? 'dang-xet' : nd.status === 'cut' ? 'loai' : undefined }));
  const leaves = s.nodes.filter((nd) => !children.has(nd.id)).length;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-4 items-start">
        <div className="w-full sm:w-72 shrink-0">
          <GridView
            values={values}
            roles={roles}
            rowHeaders={Array.from({ length: n }, (_, i) => String(i + 1))}
            colHeaders={[...Array.from({ length: n }, (_, i) => String(i + 1)), ...(hasMin ? ['min'] : [])]}
            corner="từ \ tới"
            cellW={n <= 6 ? 40 : 34}
            cellH={30}
            title="Ma trận chi phí"
          />
          <p className="text-xs text-muted mt-1">Cột min là cạnh ra rẻ nhất của mỗi thành phố. Ô xanh là các cạnh trên đường đang đi.</p>
        </div>
        <div className="text-sm space-y-1 min-w-0">
          <p>
            Đường đi: <span className="font-mono">{s.path.length ? s.path.map((x) => x + 1).join(' → ') : '–'}</span>
          </p>
          <p>
            Chi phí: <span className="font-mono font-bold">{s.cost}</span>
            {s.bound !== null && (
              <>
                , cận dưới: <span className="font-mono font-bold">{s.bound}</span>
              </>
            )}
          </p>
          <p>
            Tốt nhất: <span className="font-mono font-bold">{s.best ?? '∞'}</span>
            {s.bestPath.length > 0 && <span className="font-mono text-muted"> ({s.bestPath.map((x) => x + 1).join(' → ')})</span>}
          </p>
          <p>
            Số nút: <span className="font-mono">{s.calls}</span>, nhánh bị cắt: <span className="font-mono">{s.cuts}</span>
          </p>
        </div>
      </div>
      {s.showTree && tNodes.length > 0 && (
        <div className="overflow-x-auto">
          <p className="text-sm text-muted mb-1">Cây tìm kiếm: mỗi nút là thành phố vừa tới, số nhỏ là cận dưới (hoặc tổng hành trình ở lá). Nút chấm mờ là nhánh bị cắt.</p>
          <TreeView nodes={tNodes} edges={tEdges} slotW={Math.max(30, Math.min(44, 900 / Math.max(1, leaves)))} levelH={54} nodeW={28} nodeH={24} title={`Cây có ${tNodes.length} nút`} />
        </div>
      )}
    </div>
  );
}

import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import type { Role } from '../../engine/types';
import { GridView } from '../../renderers/GridView';
import { tidyLayout, TreeView, type TreeEdge, type TreeNode } from '../../renderers/TreeView';
import type { C6Input, C6State, NodeStatus } from './trace';

const STATUS_ROLE: Record<NodeStatus, Role> = { dang: 'dang-xet', xong: 'da-chot', cut: 'loai', nghiem: 'ket-qua' };

export function C6View({ step }: ViewProps<C6Input, C6State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  const n = s.n;

  // Bàn cờ
  const values: string[][] = [];
  const roles = new Map<string, Role>();
  for (let r = 0; r < n; r++) {
    const row: string[] = [];
    for (let c = 0; c < n; c++) {
      const key = `${r},${c}`;
      const isQueen = s.queens[r] === c;
      const attacked = s.queens.some((qc, qr) => qc === c || qr - qc === r - c || qr + qc === r + c);
      if (isQueen) {
        row.push('♛');
        roles.set(key, rm.get(`q:${key}`) ?? 'da-chot');
      } else if (s.board[r][c] === '#') {
        row.push('#');
        roles.set(key, rm.get(`cell:${key}`) ?? 'loai');
      } else {
        row.push('');
        const tr = rm.get(`cell:${key}`);
        if (tr) roles.set(key, tr);
        else if (attacked) roles.set(key, 'loai');
      }
    }
    values.push(row);
  }

  // Cây quay lui
  const children = new Map<number, number[]>();
  for (const nd of s.nodes) if (nd.parent >= 0) children.set(nd.parent, [...(children.get(nd.parent) ?? []), nd.id]);
  const lay = tidyLayout(0, children);
  const tNodes: TreeNode[] = s.nodes.map((nd) => ({
    id: nd.id,
    x: lay.get(nd.id)!.x,
    depth: lay.get(nd.id)!.depth,
    label: nd.id === 0 ? 'gốc' : String(nd.c),
    role: STATUS_ROLE[nd.status],
  }));
  const tEdges: TreeEdge[] = s.nodes.filter((nd) => nd.parent >= 0).map((nd) => ({ from: nd.parent, to: nd.id, role: nd.status === 'dang' ? 'dang-xet' : nd.status === 'cut' ? 'loai' : 'chua-xet' }));

  return (
    <div className="flex flex-wrap gap-4 items-start">
      <div className="w-full sm:w-60 shrink-0">
        <p className="text-sm font-semibold mb-1">Bàn cờ</p>
        <GridView
          values={values}
          roles={roles}
          rowHeaders={Array.from({ length: n }, (_, i) => `hàng ${i}`)}
          colHeaders={Array.from({ length: n }, (_, i) => String(i))}
          cellW={34}
          cellH={34}
          title={`Bàn cờ ${n} × ${n}, đã đặt ${s.queens.length} hậu`}
        />
        <p className="text-xs text-muted mt-1"># là ô cấm. Ô mờ, viền chấm là ô bị các hậu đã đặt khống chế.</p>
        <p className="text-sm mt-2">
          Số cách đã tìm: <span className="font-mono font-bold">{s.count}</span>
        </p>
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold mb-1">Cây quay lui (mỗi nút ghi cột của hậu; tầng k là hàng k − 1)</p>
        <div className="overflow-x-auto">
          <TreeView nodes={tNodes} edges={tEdges} slotW={30} levelH={46} nodeW={28} nodeH={26} title={`Cây quay lui có ${s.nodes.length} nút`} />
        </div>
      </div>
    </div>
  );
}

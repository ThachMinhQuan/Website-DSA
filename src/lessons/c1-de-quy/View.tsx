import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import type { Role } from '../../engine/types';
import { RoleBox } from '../../renderers/RoleBox';
import { tidyLayout, TreeView, type TreeEdge, type TreeNode } from '../../renderers/TreeView';
import type { C1Input, C1State, CallStatus } from './trace';

const STATUS_ROLE: Record<CallStatus, Role> = { dang: 'dang-xet', xong: 'da-chot', nho: 'so-sanh', lap: 'loai' };

export function C1View({ step }: ViewProps<C1Input, C1State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  const name = s.mode === 'gt' ? 'fact' : 'fib';

  const children = new Map<number, number[]>();
  for (const nd of s.nodes) if (nd.parent >= 0) children.set(nd.parent, [...(children.get(nd.parent) ?? []), nd.id]);
  const lay = s.nodes.length ? tidyLayout(0, children) : new Map<number, { x: number; depth: number }>();
  const tNodes: TreeNode[] = s.nodes.map((nd) => ({
    id: nd.id,
    x: lay.get(nd.id)?.x ?? 0,
    depth: lay.get(nd.id)?.depth ?? 0,
    label: `${name === 'fact' ? 'f' : 'F'}(${nd.arg})`,
    sub: nd.value === null ? undefined : `= ${nd.value}`,
    role: rm.get(`call:${nd.id}`) ?? STATUS_ROLE[nd.status],
  }));
  const tEdges: TreeEdge[] = s.nodes.filter((nd) => nd.parent >= 0).map((nd) => ({ from: nd.parent, to: nd.id, role: nd.status === 'dang' ? 'dang-xet' : undefined }));

  // ngăn xếp: khung trên cùng là lời gọi đang chạy
  const frameH = 30;
  const frames = [...s.stack].reverse();
  const stackH = Math.max(1, frames.length) * (frameH + 4) + 28;
  return (
    <div className="grid gap-3 md:grid-cols-[9rem_1fr] items-start">
      <div>
        <p className="text-sm text-muted mb-1">Ngăn xếp lời gọi</p>
        <svg viewBox={`0 0 140 ${stackH}`} width={140} role="img" aria-label={`Ngăn xếp có ${frames.length} khung`}>
          {frames.length === 0 && (
            <text x={70} y={24} textAnchor="middle" fontSize={12} className="svg-muted">
              (rỗng)
            </text>
          )}
          {frames.map((id, k) => {
            const nd = s.nodes[id];
            return <RoleBox key={id} x={10} y={6 + k * (frameH + 4)} w={120} h={frameH} role={k === 0 ? 'dang-xet' : 'chua-xet'} rx={4} text={`${name}(${nd.arg})`} fontSize={13} />;
          })}
          <line x1={6} x2={134} y1={stackH - 18} y2={stackH - 18} className="svg-ink-stroke" strokeWidth={2} />
          <text x={70} y={stackH - 4} textAnchor="middle" fontSize={11} className="svg-muted">
            đáy (main)
          </text>
        </svg>
      </div>
      <div className="min-w-0 overflow-x-auto">
        <p className="text-sm text-muted mb-1">
          Cây gọi: {s.calls} lời gọi. Viền đậm là đang chạy, xanh là đã trả về
          {s.mode === 'fib' ? ', viền gạch là lấy từ bảng nhớ' : s.mode === 'fib-thuong' ? ', chấm mờ là tính lặp lại' : ''}.
        </p>
        {tNodes.length > 0 && <TreeView nodes={tNodes} edges={tEdges} slotW={46} levelH={52} nodeW={42} nodeH={34} title={`Cây gọi đệ quy có ${tNodes.length} nút`} />}
      </div>
    </div>
  );
}

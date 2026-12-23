import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import { ArrayView } from '../../renderers/ArrayView';
import { TreeView, type TreeEdge, type TreeNode } from '../../renderers/TreeView';
import type { F15Input, F15State } from './trace';

const SLOT = 46;
const PAD = 14;

export function F15View({ step }: ViewProps<F15Input, F15State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  const nodes: TreeNode[] = [];
  const edges: TreeEdge[] = [];
  const walk = (node: number, l: number, r: number, depth: number) => {
    const v = s.t[node];
    nodes.push({
      id: node,
      x: (l - 1 + (r - 1)) / 2,
      depth,
      label: v === null || v === undefined ? '' : String(v),
      sub: `[${l},${r}]`,
      role: rm.get(`node:${node}`) ?? 'chua-xet',
    });
    if (l === r) return;
    const mid = Math.floor((l + r) / 2);
    edges.push({ from: node, to: 2 * node, role: rm.get(`node:${2 * node}`) === 'loai' ? 'loai' : 'chua-xet' });
    edges.push({ from: node, to: 2 * node + 1, role: rm.get(`node:${2 * node + 1}`) === 'loai' ? 'loai' : 'chua-xet' });
    walk(2 * node, l, mid, depth + 1);
    walk(2 * node + 1, mid + 1, r, depth + 1);
  };
  walk(1, 1, s.n, 0);
  const width = PAD * 2 + s.n * SLOT;
  const style = { maxWidth: width * 1.3 };

  return (
    <div>
      <p className="font-mono text-sm mb-2">
        <span className="font-bold">{s.op}</span>
        {s.outputs.length > 0 && <span className="text-muted">, đã in: {s.outputs.join(', ')}</span>}
      </p>
      <div style={{ minWidth: Math.min(width, 560) }}>
        <TreeView nodes={nodes} edges={edges} slotW={SLOT} nodeW={42} nodeH={38} levelH={58} pad={PAD} minSlots={s.n} svgStyle={style} title={`Cây phân đoạn trên ${s.n} phần tử`} />
        <ArrayView values={s.a.slice(1)} roles={s.a.slice(1).map((_, i) => rm.get(`a:${i + 1}`))} indexLabel={(i) => String(i + 1)} cell={SLOT} maxScale={1.3} title={`Dãy a gồm ${s.n} phần tử`} />
      </div>
    </div>
  );
}

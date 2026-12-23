import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import { TreeView, tidyLayout, type TreeEdge, type TreeNode } from '../../renderers/TreeView';
import { leafName, type D8Input, type D8State } from './trace';

export function D8View({ step, input }: ViewProps<D8Input, D8State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  if (!s.nodes.length) return <p className="text-sm">Tổng độ dài mã nhỏ nhất: {s.total}</p>;
  const nLeaf = input.f.length;

  const children = new Map<number, number[]>();
  for (const nd of s.nodes) if (nd.left >= 0) children.set(nd.id, [nd.left, nd.right]);

  const nodes: TreeNode[] = [];
  const edges: TreeEdge[] = [];
  let offset = 0;
  for (const r of s.roots) {
    const lay = tidyLayout(r, children);
    let maxX = 0;
    for (const [id, p] of lay) {
      const nd = s.nodes[id];
      const isLeaf = nd.left < 0;
      maxX = Math.max(maxX, p.x);
      nodes.push({
        id,
        x: p.x + offset,
        depth: p.depth,
        label: String(nd.w),
        sub: isLeaf ? (s.codes ? `${leafName(id, nLeaf)}=${s.codes[id] || '–'}` : leafName(id, nLeaf)) : undefined,
        role: rm.get(`n:${id}`) ?? (s.codes && isLeaf ? 'ket-qua' : undefined),
      });
      if (!isLeaf) {
        edges.push({ from: id, to: nd.left });
        edges.push({ from: id, to: nd.right });
      }
    }
    offset += maxX + 1;
  }
  const slotW = 64;
  const width = 20 + offset * slotW;
  return (
    <div className="space-y-2 overflow-x-auto">
      <TreeView nodes={nodes} edges={edges} slotW={slotW} nodeW={58} nodeH={40} levelH={58} title="Rừng cây Huffman" svgStyle={{ maxWidth: width * 1.25, minWidth: Math.min(width, 360) }} />
      {s.codes && <p className="text-sm text-muted">Cạnh sang con trái là bit 0, sang con phải là bit 1.</p>}
    </div>
  );
}

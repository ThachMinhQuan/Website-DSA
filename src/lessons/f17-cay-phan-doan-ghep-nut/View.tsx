import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import type { Role } from '../../engine/types';
import { GridView } from '../../renderers/GridView';
import { TreeView, type TreeEdge, type TreeNode } from '../../renderers/TreeView';
import { fmt, type F17Input, type F17State } from './trace';

export function F17View({ step }: ViewProps<F17Input, F17State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  if (!s.n) return <p className="text-sm">{step.message}</p>;
  const { size, n } = s;
  const nodes: TreeNode[] = [];
  const edges: TreeEdge[] = [];
  const depthOf = (k: number) => Math.floor(Math.log2(k));
  const maxD = depthOf(size);
  for (let k = 1; k < 2 * size; k++) {
    const d = depthOf(k);
    const w = 1 << (maxD - d);
    const first = (k - (1 << d)) * w;
    const pad = first >= n;
    nodes.push({
      id: k,
      x: first + (w - 1) / 2,
      depth: d,
      label: pad ? '·' : fmt(s.t[k][3]),
      sub: k >= size ? (pad ? '' : `ngày ${k - size + 1}`) : undefined,
      role: rm.get(`n:${k}`) ?? (pad ? 'loai' : undefined),
    });
    if (k < size) edges.push({ from: k, to: 2 * k }, { from: k, to: 2 * k + 1 });
  }
  const cardRoles = new Map<string, Role>();
  s.cards.forEach((c, j) => {
    if (c.role) for (let r = 0; r < 4; r++) cardRoles.set(`${r},${j}`, c.role);
  });
  const opText = (o: { t: number; u: number; v: number }) => (o.t === 1 ? `ngày ${o.u} = ${o.v}` : `hỏi [${o.u},${o.v}]`);
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-1.5 text-sm">
        {s.ops.map((o, i) => (
          <span
            key={i}
            className="rounded border px-1.5 py-0.5 font-mono"
            style={i === s.cur ? { background: 'var(--r-dang-xet-f)', borderColor: 'var(--r-dang-xet-s)' } : i < s.cur ? { opacity: 0.5 } : undefined}
          >
            {opText(o)}
          </span>
        ))}
      </div>
      <TreeView nodes={nodes} edges={edges} slotW={56} nodeW={50} nodeH={38} levelH={56} minSlots={size} title="Cây phân đoạn dựng từ dưới lên; số trong nút là đoạn con lớn nhất của nó" />
      {s.cards.length > 0 && (
        <GridView
          values={[0, 1, 2, 3].map((r) => s.cards.map((c) => fmt(c.info[r])))}
          roles={cardRoles}
          rowHeaders={['tổng', 'tiền tố', 'hậu tố', 'tốt nhất']}
          colHeaders={s.cards.map((c) => c.name)}
          cellW={92}
          cellH={28}
          title="Bốn số của các nút đang ghép"
        />
      )}
      <p className="text-sm">
        <span className="text-muted">Đã in: </span>
        <span className="font-mono">{s.out.length ? s.out.join(' | ') : 'chưa có'}</span>
      </p>
    </div>
  );
}

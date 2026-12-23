import type { CSSProperties } from 'react';
import type { Role } from '../engine/types';
import { RoleBox } from './RoleBox';

export interface TreeNode {
  id: string | number;
  x: number; // vị trí ngang theo đơn vị ô (có thể lẻ)
  depth: number;
  label: string;
  sub?: string;
  role?: Role;
}

export interface TreeEdge {
  from: string | number;
  to: string | number;
  role?: Role;
}

interface Props {
  nodes: TreeNode[];
  edges: TreeEdge[];
  slotW?: number;
  levelH?: number;
  nodeW?: number;
  nodeH?: number;
  title: string;
  minSlots?: number;
  pad?: number;
  svgStyle?: CSSProperties;
}

/** Cây tổng quát: cây gọi đệ quy, cây quay lui, heap, cây phân đoạn... Bố cục do bài tự tính (x, depth). */
export function TreeView({ nodes, edges, slotW = 56, levelH = 62, nodeW = 50, nodeH = 36, title, minSlots = 1, pad = 10, svgStyle }: Props) {
  const maxX = Math.max(minSlots - 1, ...nodes.map((n) => n.x), 0);
  const maxD = Math.max(0, ...nodes.map((n) => n.depth));
  const width = pad * 2 + (maxX + 1) * slotW;
  const height = pad * 2 + maxD * levelH + nodeH;
  const pos = new Map(nodes.map((n) => [n.id, { cx: pad + n.x * slotW + slotW / 2, cy: pad + n.depth * levelH + nodeH / 2 }]));

  return (
    <svg viewBox={`0 0 ${width} ${height}`} width="100%" style={svgStyle ?? { maxWidth: width * 1.4, minWidth: Math.min(width, 640) }} role="img" aria-label={title}>
      {edges.map((e, k) => {
        const a = pos.get(e.from);
        const b = pos.get(e.to);
        if (!a || !b) return null;
        return (
          <line key={k} x1={a.cx} y1={a.cy + nodeH / 2} x2={b.cx} y2={b.cy - nodeH / 2} className={`re re-${e.role ?? 'chua-xet'} anim`} />
        );
      })}
      {nodes.map((n) => {
        const p = pos.get(n.id)!;
        return <RoleBox key={n.id} x={p.cx - nodeW / 2} y={p.cy - nodeH / 2} w={nodeW} h={nodeH} role={n.role} text={n.label} sub={n.sub} fontSize={n.label.length > 5 ? 11 : 13} />;
      })}
    </svg>
  );
}

/**
 * Bố cục cây gọn: lá xếp lần lượt từ trái sang, nút cha nằm giữa con đầu và con cuối.
 * children: danh sách con theo thứ tự. Trả về x và depth cho từng nút.
 */
export function tidyLayout(root: number, children: Map<number, number[]>): Map<number, { x: number; depth: number }> {
  const out = new Map<number, { x: number; depth: number }>();
  let next = 0;
  const visit = (u: number, d: number) => {
    const ch = children.get(u) ?? [];
    if (ch.length === 0) {
      out.set(u, { x: next++, depth: d });
      return;
    }
    for (const c of ch) visit(c, d + 1);
    const xs = ch.map((c) => out.get(c)!.x);
    out.set(u, { x: (xs[0] + xs[xs.length - 1]) / 2, depth: d });
  };
  visit(root, 0);
  return out;
}

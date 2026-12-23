import { useId } from 'react';
import type { Role } from '../engine/types';
import { ROLE_INFO } from '../engine/roles';
import { ArrowMarkers } from './RoleBox';
import { edgeGeometry, GH, GW, NODE_R, type GEdge, type Positions } from './graph';

interface Props {
  n: number;
  edges: GEdge[];
  directed: boolean;
  pos: Positions;
  nodeRoles?: Map<number, Role>;
  edgeRoles?: Map<number, Role>;
  badges?: Record<number, string>;
  title: string;
  /** false: không in trọng số trên cạnh (đồ thị không trọng số) */
  weighted?: boolean;
  /** nhãn thay cho số hiệu đỉnh (ví dụ literal "¬3" trong 2-SAT) */
  labels?: Record<number, string>;
  /** chữ trên cạnh thay cho trọng số (ví dụ "luồng/sức chứa") */
  edgeLabels?: string[];
}

/** Đồ thị: đỉnh tròn, cạnh cong khi có nhiều cạnh nối cùng cặp, trọng số giữa cạnh, nhãn phụ trên đỉnh. */
export function GraphView({ n, edges, directed, pos, nodeRoles, edgeRoles, badges, title, weighted = true, labels, edgeLabels }: Props) {
  const uid = useId().replace(/:/g, '');
  const geo = edgeGeometry(edges, pos);
  return (
    <svg viewBox={`0 0 ${GW} ${GH}`} width="100%" role="img" aria-label={title} style={{ maxWidth: GW * 1.5 }}>
      <ArrowMarkers prefix={uid} />
      {edges.map((e, k) => {
        const g = geo[k];
        if (!g) return null;
        const role = edgeRoles?.get(k) ?? 'chua-xet';
        return (
          <g key={k}>
            <path d={g.d} className={`re re-${role} anim`} markerEnd={directed ? `url(#${uid}-${role})` : undefined} />
            {weighted && <text
              x={g.lx}
              y={g.ly + 4}
              textAnchor="middle"
              fontSize={13}
              fontWeight={600}
              className="rt"
              style={{ paintOrder: 'stroke', stroke: 'var(--c-paper)', strokeWidth: 5 }}
            >
              {edgeLabels?.[k] ?? e.w}
            </text>}
          </g>
        );
      })}
      {Array.from({ length: n }, (_, i) => i + 1).map((v) => {
        const p = pos[v];
        if (!p) return null;
        const role = nodeRoles?.get(v) ?? 'chua-xet';
        const glyph = ROLE_INFO[role].glyph;
        return (
          <g key={v}>
            <circle cx={p.x} cy={p.y} r={NODE_R} className={`rb rb-${role} anim`} />
            {role === 'da-chot' && <circle cx={p.x} cy={p.y} r={NODE_R - 4} className="rb-inner" />}
            <text x={p.x} y={p.y + 5} textAnchor="middle" fontSize={(labels?.[v] ?? '').length > 2 ? 13 : 15} fontWeight={700} className={role === 'loai' ? 'rt rt-loai' : 'rt'}>
              {labels?.[v] ?? v}
            </text>
            {glyph && (
              <text x={p.x + NODE_R + 2} y={p.y - NODE_R + 6} fontSize={12} className={`rg rg-${role}`} aria-hidden>
                {glyph}
              </text>
            )}
            {badges?.[v] !== undefined && (
              <text
                x={p.x}
                y={p.y - NODE_R - 7}
                textAnchor="middle"
                fontSize={13}
                fontWeight={700}
                className="svg-accent"
                fontFamily="var(--font-mono)"
                style={{ paintOrder: 'stroke', stroke: 'var(--c-paper)', strokeWidth: 5 }}
              >
                {badges[v]}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

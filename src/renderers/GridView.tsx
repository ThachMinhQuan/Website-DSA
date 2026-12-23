import { useId } from 'react';
import type { Role } from '../engine/types';
import { ArrowMarkers, RoleBox } from './RoleBox';

export interface GridArrow {
  from: [number, number];
  to: [number, number];
  role?: Role;
}

interface Props {
  values: string[][];
  roles?: Map<string, Role>; // khóa "r,c"
  rowHeaders?: string[];
  colHeaders?: string[];
  arrows?: GridArrow[];
  cellW?: number;
  cellH?: number;
  corner?: string;
  title: string;
}

/** Bảng hai chiều: quy hoạch động, ma trận, lưới, bàn cờ. */
export function GridView({ values, roles, rowHeaders, colHeaders, arrows = [], cellW = 42, cellH = 34, corner, title }: Props) {
  const uid = useId().replace(/:/g, '');
  const R = values.length;
  // Hàng có thể dài ngắn khác nhau (tam giác Pascal, hàng cuối của lưới): lấy hàng dài nhất
  const C = R ? Math.max(...values.map((row) => row.length)) : 0;
  // Cột tiêu đề hàng rộng theo nhãn dài nhất (chữ mono 11px ≈ 6.8px mỗi ký tự), tối thiểu 64.
  const left = rowHeaders ? Math.max(64, Math.ceil(Math.max(0, ...rowHeaders.map((h) => h.length)) * 6.8) + 12) : 6;
  const top = colHeaders ? 26 : 6;
  const width = left + C * cellW + 8;
  const height = top + R * cellH + 8;
  const center = (r: number, c: number) => [left + c * cellW + cellW / 2, top + r * cellH + cellH / 2] as const;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} width="100%" style={{ maxWidth: width * 1.4 }} role="img" aria-label={title}>
      <ArrowMarkers prefix={uid} />
      {corner && (
        <text x={left - 8} y={top - 9} textAnchor="end" fontSize={11} className="svg-muted">
          {corner}
        </text>
      )}
      {colHeaders?.map((h, c) => (
        <text key={c} x={left + c * cellW + cellW / 2} y={top - 9} textAnchor="middle" fontSize={11} className="svg-muted" fontFamily="var(--font-mono)">
          {h}
        </text>
      ))}
      {rowHeaders?.map((h, r) => (
        <text key={r} x={left - 8} y={top + r * cellH + cellH / 2 + 4} textAnchor="end" fontSize={12} className="svg-muted" fontFamily="var(--font-mono)">
          {h}
        </text>
      ))}
      {values.map((row, r) =>
        row.map((v, c) => (
          <RoleBox key={`${r},${c}`} x={left + c * cellW + 1} y={top + r * cellH + 1} w={cellW - 2} h={cellH - 2} rx={3} role={roles?.get(`${r},${c}`) ?? 'chua-xet'} text={v} fontSize={v.length > 3 ? 11 : 13} />
        )),
      )}
      {arrows.map((a, k) => {
        const [x1, y1] = center(a.from[0], a.from[1]);
        const [x2, y2] = center(a.to[0], a.to[1]);
        const dx = x2 - x1;
        const dy = y2 - y1;
        const len = Math.hypot(dx, dy) || 1;
        const s = 12;
        const role = a.role ?? 'dang-xet';
        return (
          <line
            key={k}
            x1={x1 + (dx / len) * s}
            y1={y1 + (dy / len) * s}
            x2={x2 - (dx / len) * s}
            y2={y2 - (dy / len) * s}
            className={`re re-${role}`}
            markerEnd={`url(#${uid}-${role})`}
          />
        );
      })}
    </svg>
  );
}

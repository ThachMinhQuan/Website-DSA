import type { Role } from '../engine/types';
import { ROLE_INFO } from '../engine/roles';

interface Props {
  x: number;
  y: number;
  w: number;
  h: number;
  role?: Role;
  rx?: number;
  text?: string | number;
  sub?: string;
  fontSize?: number;
}

/** Ô hình chữ nhật tô theo vai trò, kèm ký hiệu góc trên phải và viền riêng cho từng vai trò. */
export function RoleBox({ x, y, w, h, role = 'chua-xet', rx = 6, text, sub, fontSize = 15 }: Props) {
  const glyph = ROLE_INFO[role].glyph;
  const textY = sub ? h / 2 - 2 : h / 2 + fontSize * 0.35;
  // cả khung lẫn chữ dời bằng transform của nhóm, nên trượt cùng nhau khi đổi vị trí
  return (
    <g className="anim" style={{ transform: `translate(${x}px, ${y}px)` }}>
      <rect x={0} y={0} width={w} height={h} rx={rx} className={`rb rb-${role} anim`} />
      {role === 'da-chot' && (
        <rect x={3} y={3} width={w - 6} height={h - 6} rx={Math.max(0, rx - 2)} className="rb-inner" />
      )}
      {text !== undefined && (
        <text
          x={w / 2}
          y={textY}
          textAnchor="middle"
          fontSize={fontSize}
          className={role === 'loai' ? 'rt rt-loai' : 'rt'}
          textDecoration={role === 'loai' ? 'line-through' : undefined}
        >
          {text}
        </text>
      )}
      {sub && (
        <text x={w / 2} y={h / 2 + 13} textAnchor="middle" fontSize={11} className="rt svg-muted">
          {sub}
        </text>
      )}
      {glyph && (
        <text x={w - 3} y={11} textAnchor="end" fontSize={11} className={`rg rg-${role}`} aria-hidden>
          {glyph}
        </text>
      )}
    </g>
  );
}

/** Đầu mũi tên theo vai trò. Đặt trong <defs>; id = `${prefix}-${role}`. */
export function ArrowMarkers({ prefix }: { prefix: string }) {
  const roles: Role[] = ['chua-xet', 'dang-xet', 'so-sanh', 'da-chot', 'loai', 'ket-qua'];
  return (
    <defs>
      {roles.map((r) => (
        <marker
          key={r}
          id={`${prefix}-${r}`}
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          markerUnits="userSpaceOnUse"
          orient="auto-start-reverse"
        >
          <path d="M0,0 L10,5 L0,10 z" className={`mk-${r}`} transform="scale(1)" />
        </marker>
      ))}
    </defs>
  );
}

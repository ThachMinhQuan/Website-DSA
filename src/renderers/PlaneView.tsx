// Mặt phẳng toạ độ cho các bài hình học (nhóm K): cùng tỉ lệ hai trục, trục y hướng lên.
import { useId, type ReactNode } from 'react';
import type { Role } from '../engine/types';
import { ArrowMarkers } from './RoleBox';

export interface Proj {
  X: (x: number) => number;
  Y: (y: number) => number;
  /** Số pixel cho một đơn vị toạ độ. */
  s: number;
  /** Tiền tố id cho marker mũi tên. */
  uid: string;
  /** Kích thước khung (pixel). */
  w: number;
  h: number;
}

interface Props {
  /** Các điểm phải nằm gọn trong khung. */
  fit: [number, number][];
  width?: number;
  height?: number;
  /** Vẽ trục Ox, Oy khi gốc nằm trong khung. */
  axes?: boolean;
  label: string;
  children: (P: Proj) => ReactNode;
}

const PAD = 26;

/** Bước lưới "đẹp" (1, 2, 5 × 10^k) để có khoảng 6–12 vạch. */
function niceStep(span: number) {
  const raw = span / 8;
  const p = 10 ** Math.floor(Math.log10(raw || 1));
  for (const m of [1, 2, 5, 10]) if (m * p >= raw) return m * p;
  return 10 * p;
}

export function PlaneView({ fit, width = 520, height = 340, axes = true, label, children }: Props) {
  const uid = useId().replace(/:/g, '');
  const xs = fit.map((p) => p[0]);
  const ys = fit.map((p) => p[1]);
  let x0 = Math.min(...xs, axes ? 0 : Infinity);
  let x1 = Math.max(...xs, axes ? 0 : -Infinity);
  let y0 = Math.min(...ys, axes ? 0 : Infinity);
  let y1 = Math.max(...ys, axes ? 0 : -Infinity);
  if (!Number.isFinite(x0)) [x0, x1, y0, y1] = [-1, 1, -1, 1];
  if (x1 - x0 < 1e-9) [x0, x1] = [x0 - 1, x1 + 1];
  if (y1 - y0 < 1e-9) [y0, y1] = [y0 - 1, y1 + 1];
  const s = Math.min((width - 2 * PAD) / (x1 - x0), (height - 2 * PAD) / (y1 - y0));
  // canh giữa phần thừa theo chiều còn lại
  const ox = PAD + (width - 2 * PAD - s * (x1 - x0)) / 2;
  const oy = PAD + (height - 2 * PAD - s * (y1 - y0)) / 2;
  const X = (x: number) => ox + (x - x0) * s;
  const Y = (y: number) => height - oy - (y - y0) * s;
  const span = Math.max(x1 - x0, y1 - y0);
  // toạ độ đề bài là số nguyên: khung đủ rộng thì không chia lưới lẻ
  const step = Math.max(span > 4 ? 1 : 0, niceStep(span));
  const gx: number[] = [];
  for (let v = Math.ceil(x0 / step) * step; v <= x1 + 1e-9; v += step) gx.push(v);
  const gy: number[] = [];
  for (let v = Math.ceil(y0 / step) * step; v <= y1 + 1e-9; v += step) gy.push(v);
  const P: Proj = { X, Y, s, uid, w: width, h: height };
  return (
    <svg viewBox={`0 0 ${width} ${height}`} width="100%" style={{ maxWidth: width * 1.3 }} role="img" aria-label={label}>
      <ArrowMarkers prefix={uid} />
      {gx.map((v) => (
        <line key={`gx${v}`} x1={X(v)} y1={Y(y0)} x2={X(v)} y2={Y(y1)} stroke="currentColor" opacity={0.08} />
      ))}
      {gy.map((v) => (
        <line key={`gy${v}`} x1={X(x0)} y1={Y(v)} x2={X(x1)} y2={Y(v)} stroke="currentColor" opacity={0.08} />
      ))}
      {axes && (
        <g opacity={0.45}>
          <line x1={X(x0)} y1={Y(0)} x2={X(x1)} y2={Y(0)} stroke="currentColor" />
          <line x1={X(0)} y1={Y(y0)} x2={X(0)} y2={Y(y1)} stroke="currentColor" />
        </g>
      )}
      {gx
        .filter((v) => Math.abs(v) > 1e-9)
        .map((v) => (
          <text key={`tx${v}`} x={X(v)} y={Math.min(height - 4, Math.max(12, (axes ? Y(0) : Y(y0)) + 13))} textAnchor="middle" fontSize={9} className="svg-muted" fontFamily="var(--font-mono)">
            {+v.toFixed(6)}
          </text>
        ))}
      {gy
        .filter((v) => Math.abs(v) > 1e-9)
        .map((v) => (
          <text key={`ty${v}`} x={Math.max(4, (axes ? X(0) : X(x0)) - 4)} y={Y(v) + 3} textAnchor="end" fontSize={9} className="svg-muted" fontFamily="var(--font-mono)">
            {+v.toFixed(6)}
          </text>
        ))}
      {children(P)}
    </svg>
  );
}

/** Một điểm có nhãn. dx, dy dời nhãn (pixel). */
export function PPoint({ P, x, y, role = 'chua-xet', label, r = 5, dx = 7, dy = -7 }: { P: Proj; x: number; y: number; role?: Role; label?: string; r?: number; dx?: number; dy?: number }) {
  // nhãn sát mép thì lật sang phía còn lại cho khỏi bị cắt
  const len = (label?.length ?? 0) * 7;
  if (dx > 0 && P.X(x) + dx + len > P.w - 2) dx = -dx;
  else if (dx < 0 && P.X(x) + dx - len < 2) dx = -dx;
  if (dy < 0 && P.Y(y) + dy < 12) dy = 16;
  return (
    <g>
      <circle cx={P.X(x)} cy={P.Y(y)} r={r} className={`rb rb-${role}`} />
      {label && (
        <text x={P.X(x) + dx} y={P.Y(y) + dy} fontSize={12} fontWeight={600} fill="currentColor" textAnchor={dx < 0 ? 'end' : 'start'}>
          {label}
        </text>
      )}
    </g>
  );
}

/** Đoạn thẳng; arrow = có mũi tên ở đầu cuối. */
export function PSeg({ P, a, b, role = 'chua-xet', arrow = false, label }: { P: Proj; a: [number, number]; b: [number, number]; role?: Role; arrow?: boolean; label?: string }) {
  const mx = (P.X(a[0]) + P.X(b[0])) / 2;
  const my = (P.Y(a[1]) + P.Y(b[1])) / 2;
  return (
    <g>
      <line x1={P.X(a[0])} y1={P.Y(a[1])} x2={P.X(b[0])} y2={P.Y(b[1])} className={`re re-${role}`} markerEnd={arrow ? `url(#${P.uid}-${role})` : undefined} />
      {label && (
        <text x={mx + 6} y={my - 6} fontSize={11} fill="currentColor">
          {label}
        </text>
      )}
    </g>
  );
}

/** Đa giác (đóng) tô nhạt theo vai trò. */
export function PPoly({ P, pts, role = 'chua-xet', fillOpacity = 0.35, closed = true }: { P: Proj; pts: [number, number][]; role?: Role; fillOpacity?: number; closed?: boolean }) {
  const d = pts.map(([x, y]) => `${P.X(x)},${P.Y(y)}`).join(' ');
  return closed ? (
    <polygon points={d} className={`rb rb-${role}`} style={{ fillOpacity }} />
  ) : (
    <polyline points={d} className={`re re-${role}`} />
  );
}

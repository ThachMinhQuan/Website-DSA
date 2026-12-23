import { useId, useRef, useState, type PointerEvent } from 'react';
import { ArrowMarkers } from '../../renderers/RoleBox';

const R = 6; // lưới [−R, R]
const S = 24; // pixel mỗi đơn vị
const W = (2 * R + 1) * S;

type Pt = [number, number];

/** Kéo B, C (A ở gốc): u·v và u×v đổi theo, hình chiếu và hình bình hành vẽ lại. */
export function KeoDiem() {
  const uid = useId().replace(/:/g, '');
  const svg = useRef<SVGSVGElement>(null);
  const [B, setB] = useState<Pt>([4, 1]);
  const [C, setC] = useState<Pt>([1, 3]);
  const [drag, setDrag] = useState<'B' | 'C' | null>(null);
  const X = (x: number) => W / 2 + x * S;
  const Y = (y: number) => W / 2 - y * S;
  const toGrid = (e: PointerEvent<SVGSVGElement>): Pt | null => {
    const el = svg.current;
    const m = el?.getScreenCTM();
    if (!el || !m) return null;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
    const clamp = (v: number) => Math.max(-R, Math.min(R, Math.round(v)));
    return [clamp((p.x - W / 2) / S), clamp((W / 2 - p.y) / S)];
  };
  const move = (e: PointerEvent<SVGSVGElement>) => {
    if (!drag) return;
    const g = toGrid(e);
    if (!g || (g[0] === 0 && g[1] === 0)) return;
    (drag === 'B' ? setB : setC)(g);
  };
  const dot = B[0] * C[0] + B[1] * C[1];
  const cross = B[0] * C[1] - B[1] * C[0];
  const t = dot / (B[0] * B[0] + B[1] * B[1]);
  const H: Pt = [B[0] * t, B[1] * t];
  const D: Pt = [B[0] + C[0], B[1] + C[1]];
  const nudge = (who: 'B' | 'C', dx: number, dy: number) => {
    const [p, set] = who === 'B' ? [B, setB] : [C, setC];
    const n: Pt = [Math.max(-R, Math.min(R, p[0] + dx)), Math.max(-R, Math.min(R, p[1] + dy))];
    if (n[0] !== 0 || n[1] !== 0) set(n);
  };
  const handle = (who: 'B' | 'C', p: Pt) => (
    <g
      tabIndex={0}
      role="slider"
      aria-label={`Điểm ${who} (${p[0]}, ${p[1]}), dùng phím mũi tên để dời`}
      aria-valuenow={p[0]}
      style={{ cursor: 'grab', outline: 'none' }}
      onPointerDown={(e) => {
        (e.target as Element).setPointerCapture?.(e.pointerId);
        setDrag(who);
      }}
      onKeyDown={(e) => {
        const d: Record<string, Pt> = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] };
        if (d[e.key]) {
          e.preventDefault();
          nudge(who, ...d[e.key]);
        }
      }}
      className="focus-visible:[&>circle]:stroke-[4]"
    >
      <circle cx={X(p[0])} cy={Y(p[1])} r={14} fill="transparent" />
      <circle cx={X(p[0])} cy={Y(p[1])} r={7} className={`rb ${who === 'B' ? 'rb-dang-xet' : 'rb-so-sanh'}`} />
      <text x={X(p[0]) + 10} y={Y(p[1]) - 9} fontSize={13} fontWeight={700} fill="currentColor">
        {who}({p[0]}, {p[1]})
      </text>
    </g>
  );
  return (
    <div className="my-3 grid items-center gap-4 sm:grid-cols-[auto_1fr]">
      <svg
        ref={svg}
        viewBox={`0 0 ${W} ${W}`}
        width={W}
        style={{ maxWidth: '100%', touchAction: 'none' }}
        onPointerMove={move}
        onPointerUp={() => setDrag(null)}
        onPointerLeave={() => setDrag(null)}
        role="group"
        aria-label="Kéo điểm B và C để xem tích vô hướng, tích có hướng đổi theo"
      >
        <ArrowMarkers prefix={uid} />
        {Array.from({ length: 2 * R + 1 }, (_, i) => i - R).map((v) => (
          <g key={v} opacity={v === 0 ? 0.45 : 0.1}>
            <line x1={X(v)} y1={Y(-R)} x2={X(v)} y2={Y(R)} stroke="currentColor" />
            <line x1={X(-R)} y1={Y(v)} x2={X(R)} y2={Y(v)} stroke="currentColor" />
          </g>
        ))}
        <polygon points={`${X(0)},${Y(0)} ${X(B[0])},${Y(B[1])} ${X(D[0])},${Y(D[1])} ${X(C[0])},${Y(C[1])}`} className={`rb ${cross >= 0 ? 'rb-da-chot' : 'rb-ket-qua'}`} style={{ fillOpacity: 0.25 }} />
        <line x1={X(C[0])} y1={Y(C[1])} x2={X(H[0])} y2={Y(H[1])} className="re re-loai" />
        <line x1={X(0)} y1={Y(0)} x2={X(H[0])} y2={Y(H[1])} className="re re-ket-qua" />
        <line x1={X(0)} y1={Y(0)} x2={X(B[0])} y2={Y(B[1])} className="re re-dang-xet" markerEnd={`url(#${uid}-dang-xet)`} />
        <line x1={X(0)} y1={Y(0)} x2={X(C[0])} y2={Y(C[1])} className="re re-so-sanh" markerEnd={`url(#${uid}-so-sanh)`} />
        <text x={X(0) - 6} y={Y(0) + 16} textAnchor="end" fontSize={13} fontWeight={700} fill="currentColor">
          A
        </text>
        {handle('B', B)}
        {handle('C', C)}
      </svg>
      <div className="space-y-2 text-sm" aria-live="polite">
        <p>
          u = AB = ({B[0]}, {B[1]}), v = AC = ({C[0]}, {C[1]})
        </p>
        <p className="font-mono">
          u·v = {B[0]}·{C[0]} + {B[1]}·{C[1]} = <b>{dot}</b> → góc {dot > 0 ? 'nhọn' : dot === 0 ? 'vuông' : 'tù'}
        </p>
        <p className="font-mono">
          u×v = {B[0]}·{C[1]} − {B[1]}·{C[0]} = <b>{cross}</b> → {cross > 0 ? 'C bên trái AB' : cross < 0 ? 'C bên phải AB' : 'A, B, C thẳng hàng'}
        </p>
        <p className="text-xs text-muted">Kéo B hoặc C (hoặc bấm vào điểm rồi dùng phím mũi tên). Thử đặt C sao cho u·v = 0, rồi sao cho u×v = 0.</p>
      </div>
    </div>
  );
}

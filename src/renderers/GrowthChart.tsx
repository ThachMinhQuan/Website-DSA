/** Đồ thị số phép tính theo n, trục dọc chia theo lũy thừa của 10 để log n và 2ⁿ cùng nằm vừa một khung. */
export interface GrowthPoint {
  n: number;
  v: number;
  label: string;
}

export interface Curve {
  label: string;
  f: (n: number) => number;
}

export const STANDARD_CURVES: Curve[] = [
  { label: 'log n', f: (n) => Math.log2(n) },
  { label: 'n', f: (n) => n },
  { label: 'n log n', f: (n) => n * Math.log2(n) },
  { label: 'n²', f: (n) => n * n },
  { label: '2ⁿ', f: (n) => 2 ** n },
];

interface Props {
  maxN: number;
  points: GrowthPoint[];
  curves?: Curve[];
  /** Các đường cần làm nổi (theo nhãn). */
  highlight?: string[];
  maxPow?: number;
}

export function GrowthChart({ maxN, points, curves = STANDARD_CURVES, highlight = [], maxPow = 9 }: Props) {
  const W = 380;
  const H = 230;
  const L = 44;
  const R = 58;
  const T = 12;
  const B = 30;
  const x = (n: number) => L + ((n - 1) / Math.max(1, maxN - 1)) * (W - L - R);
  const y = (v: number) => {
    const lv = Math.log10(Math.max(1, v));
    return T + (1 - Math.min(lv, maxPow) / maxPow) * (H - T - B);
  };
  const ns = Array.from({ length: Math.max(2, maxN) * 4 - 3 }, (_, k) => 1 + k / 4);
  const ticksY = Array.from({ length: Math.floor(maxPow / 3) + 1 }, (_, k) => k * 3);
  const ticksX = [1, Math.ceil(maxN / 2), maxN].filter((v, i, arr) => arr.indexOf(v) === i);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ maxWidth: W * 1.3 }} role="img" aria-label={`Đồ thị số phép tính theo n, n từ 1 đến ${maxN}`}>
      <rect x={L} y={T} width={W - L - R} height={H - T - B} className="svg-line" fill="none" strokeWidth={1} />
      {ticksY.map((p) => (
        <g key={p}>
          <line x1={L} x2={W - R} y1={y(10 ** p)} y2={y(10 ** p)} className="svg-line" strokeWidth={0.5} strokeDasharray="2 4" />
          <text x={L - 6} y={y(10 ** p) + 4} textAnchor="end" fontSize={12.5} className="svg-muted">
            {p === 0 ? '1' : `10${toSup(p)}`}
          </text>
        </g>
      ))}
      {ticksX.map((n) => (
        <text key={n} x={x(n)} y={H - B + 16} textAnchor="middle" fontSize={12.5} className="svg-muted">
          {n}
        </text>
      ))}
      <text x={(L + W - R) / 2} y={H - 2} textAnchor="middle" fontSize={12.5} className="svg-muted">
        n
      </text>
      {curves.map((c) => {
        const pts = ns.filter((n) => Math.log10(Math.max(1, c.f(n))) <= maxPow + 0.01);
        if (!pts.length) return null;
        const d = pts.map((n, k) => `${k ? 'L' : 'M'}${x(n).toFixed(1)},${y(c.f(n)).toFixed(1)}`).join(' ');
        const last = pts[pts.length - 1];
        const hl = highlight.includes(c.label);
        return (
          <g key={c.label}>
            <path d={d} fill="none" className={hl ? 'svg-accent-stroke' : 'svg-line'} strokeWidth={hl ? 2.4 : 1.3} />
            <text x={Math.min(x(last) + 4, W - R + 4)} y={y(c.f(last)) + 4} fontSize={12.5} className={hl ? 'svg-accent' : 'svg-muted'}>
              {c.label}
            </text>
          </g>
        );
      })}
      {points.map((p, k) => (
        <g key={k}>
          <circle cx={x(p.n)} cy={y(p.v)} r={5.5} className="rb rb-ket-qua" />
          <text x={x(p.n) - 8} y={y(p.v) - 8} textAnchor="end" fontSize={12} className="svg-ink" fontWeight={600}>
            {p.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

function toSup(p: number): string {
  const m: Record<string, string> = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
  return String(p)
    .split('')
    .map((ch) => m[ch] ?? ch)
    .join('');
}

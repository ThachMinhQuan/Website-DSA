import type { ViewProps } from '../../components/sim-types';
import type { Role } from '../../engine/types';
import { RoleBox } from '../../renderers/RoleBox';
import type { I7Input, I7State } from './trace';

const CX = 125;
const CY = 125;
const R = 88;
const BEAD = 26;
const SX = 270;
const SW = 27;

export function I7View({ step }: ViewProps<I7Input, I7State, undefined>) {
  const st = step.state;
  if (!st.s) return <p className="text-sm">{step.message}</p>;
  const { s, i, j, k, cmp, ans } = st;
  const n = s.length;
  const done = ans >= 0;
  const at = (q: number, rad: number) => {
    const ang = -Math.PI / 2 + (2 * Math.PI * q) / n;
    return [CX + rad * Math.cos(ang), CY + rad * Math.sin(ang)] as const;
  };
  const compared = new Set<number>();
  if (cmp === 'gt' || cmp === 'lt') {
    compared.add((i + k) % n);
    compared.add((j + k) % n);
  }
  const beadRole = (q: number): Role => {
    if (done) return q === ans ? 'ket-qua' : 'chua-xet';
    if (compared.has(q)) return 'dang-xet';
    if (st.elim[q]) return 'loai';
    if (q === i || q === j) return 'so-sanh';
    return 'chua-xet';
  };
  const strip = (from: number, bigger: boolean) =>
    Array.from({ length: n }, (_, q) => {
      let role: Role = 'chua-xet';
      if (done) role = 'ket-qua';
      else if (q < k) role = 'da-chot';
      else if (q === k && (cmp === 'gt' || cmp === 'lt')) role = bigger ? 'loai' : 'dang-xet';
      return { ch: s[(from + q) % n], role };
    });
  const rows: { label: string; cells: { ch: string; role: Role }[] }[] = done
    ? [{ label: `từ ${ans + 1}`, cells: strip(ans, false) }]
    : [
        { label: `i = ${i + 1}`, cells: i < n ? strip(i, cmp === 'gt') : [] },
        { label: `j = ${j + 1}`, cells: j < n ? strip(j, cmp === 'lt') : [] },
      ];
  const width = SX + 52 + n * SW + 8;
  const cutA = done && n > 1 ? at(ans - 0.5, R - 20) : null;
  const cutB = done && n > 1 ? at(ans - 0.5, R + 20) : null;
  return (
    <div className="space-y-2">
      <svg viewBox={`0 0 ${width} 252`} width="100%" style={{ maxWidth: width * 1.3 }} role="img" aria-label="Vòng hạt với hai ứng viên i, j và hai dải đọc từ i, từ j">
        <circle cx={CX} cy={CY} r={R} fill="none" stroke="currentColor" opacity={0.25} strokeWidth={2} />
        {Array.from({ length: n }, (_, q) => {
          const [x, y] = at(q, R);
          const [lx, ly] = at(q, R + 25);
          return (
            <g key={q}>
              <RoleBox x={x - BEAD / 2} y={y - BEAD / 2} w={BEAD} h={BEAD} rx={BEAD / 2} role={beadRole(q)} text={s[q]} fontSize={13} />
              <text x={lx} y={ly + 4} textAnchor="middle" fontSize={10} className="svg-muted" fontFamily="var(--font-mono)">
                {q + 1}
              </text>
            </g>
          );
        })}
        {!done &&
          [
            { q: i, label: 'i' },
            { q: j, label: 'j' },
          ]
            .filter((p) => p.q < n)
            .map((p) => {
              const [x, y] = at(p.q, R - 30);
              return (
                <text key={p.label} x={x} y={y + 5} textAnchor="middle" fontSize={14} fontWeight={700} fill="currentColor" fontFamily="var(--font-mono)">
                  {p.label}
                </text>
              );
            })}
        {cutA && cutB && <line x1={cutA[0]} y1={cutA[1]} x2={cutB[0]} y2={cutB[1]} stroke="currentColor" strokeWidth={2.5} strokeDasharray="5 3" />}
        {rows.map((row, r) => (
          <g key={r}>
            <text x={SX + 46} y={82 + r * 46 + 19} textAnchor="end" fontSize={11} className="svg-muted" fontFamily="var(--font-mono)">
              {row.label}
            </text>
            {row.cells.map((c, q) => (
              <RoleBox key={q} x={SX + 52 + q * SW} y={82 + r * 46} w={SW - 2} h={30} rx={3} role={c.role} text={c.ch} fontSize={14} />
            ))}
          </g>
        ))}
        {!done && k > 0 && (
          <text x={SX + 52} y={82 + 2 * 46 + 6} fontSize={11} className="svg-muted" fontFamily="var(--font-mono)">
            {`k = ${k}`}
          </text>
        )}
      </svg>
      <p className="text-sm text-muted">Hạt gạch chéo: vị trí cắt đã bị loại. Hạt vàng: hai ứng viên đang so. Hạt xanh: cặp ký tự đang so ở khoảng cách k.</p>
    </div>
  );
}

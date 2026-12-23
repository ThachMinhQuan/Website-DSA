import type { ViewProps } from '../../components/sim-types';
import type { Role } from '../../engine/types';
import { RoleBox } from '../../renderers/RoleBox';
import type { A12Input, A12State } from './trace';

const CELL = 30;
const ROW_H = 34;
const CH = 7.4; // độ rộng ước lượng một ký tự cỡ 12

export function A12View({ step }: ViewProps<A12Input, A12State, undefined>) {
  const s = step.state;
  const W = s.W;
  const labelW = Math.max(...s.rows.map((r) => r.label.length)) * CH + 16;
  const valueW = Math.max(4, ...s.rows.map((r) => r.value.length)) * CH + 20;
  const top = 22;
  const width = labelW + W * CELL + valueW;
  const height = top + s.rows.length * ROW_H + 6;
  const roleOf = (r: number, i: number, bit: string): Role => {
    if (bit === '') return 'chua-xet';
    if (s.op === 'shr' && r === 0 && s.edge.includes(i)) return 'loai';
    if (s.op === 'shl' && r === s.res && s.edge.includes(i)) return 'so-sanh';
    if (s.hl.includes(i)) return r === s.res ? 'so-sanh' : 'dang-xet';
    if (r === s.res) return s.done ? 'ket-qua' : 'da-chot';
    return 'chua-xet';
  };
  return (
    <div className="grid gap-2">
      <svg viewBox={`0 0 ${width} ${height}`} width="100%" style={{ maxWidth: width * 1.3 }} role="img" aria-label="Các số viết ở dạng nhị phân, bit 0 ở bên phải">
        {Array.from({ length: W }, (_, c) => (
          <text key={c} x={labelW + c * CELL + CELL / 2} y={14} textAnchor="middle" fontSize={10} className="svg-muted" fontFamily="var(--font-mono)">
            {W - 1 - c}
          </text>
        ))}
        {s.rows.map((row, r) => {
          const y = top + r * ROW_H;
          return (
            <g key={r}>
              {r === s.res && <line x1={labelW - 4} x2={labelW + W * CELL + 4} y1={y - 2} y2={y - 2} className="svg-line" strokeWidth={1.5} />}
              <text x={labelW - 8} y={y + ROW_H / 2 + 2} textAnchor="end" fontSize={12} className="svg-ink" fontFamily="var(--font-mono)">
                {row.label}
              </text>
              {row.bits.map((bit, c) => {
                const i = W - 1 - c;
                return <RoleBox key={c} x={labelW + c * CELL + 1} y={y + 1} w={CELL - 2} h={ROW_H - 6} rx={3} role={roleOf(r, i, bit)} text={bit} fontSize={14} />;
              })}
              <text x={labelW + W * CELL + 10} y={y + ROW_H / 2 + 2} fontSize={12} className="svg-ink" fontFamily="var(--font-mono)">
                {row.value !== '' ? (row.value.startsWith('(') ? row.value : `= ${row.value}`) : ''}
              </text>
            </g>
          );
        })}
        {Array.from({ length: W / 4 - 1 }, (_, g) => (
          <line key={g} x1={labelW + (g + 1) * 4 * CELL} x2={labelW + (g + 1) * 4 * CELL} y1={top - 4} y2={height - 4} className="svg-line" strokeDasharray="2 3" />
        ))}
      </svg>
      {s.op === 'cnt' && (
        <p className="font-mono text-[0.95rem]">
          c = <b>{String(step.vars.c)}</b>
        </p>
      )}
    </div>
  );
}

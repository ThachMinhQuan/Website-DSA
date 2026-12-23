import type { Role } from '../engine/types';
import { RoleBox } from './RoleBox';

export interface Pointer {
  index: number; // có thể bằng n (vị trí sau phần tử cuối)
  label: string;
}

export interface Region {
  from: number;
  to: number; // bao gồm; nếu to < from thì vùng rỗng
  label: string;
}

interface Props {
  values: (number | string)[];
  roles?: (Role | undefined)[];
  pointers?: Pointer[];
  regions?: Region[];
  cell?: number;
  indexLabel?: (i: number) => string;
  title?: string;
}

/** Mảng dạng ô, chỉ số bên dưới, con trỏ có nhãn, và các vùng có ngoặc phía trên. */
export function ArrayView({ values, roles = [], pointers = [], regions = [], cell = 48, indexLabel, title, maxScale = 1.5 }: Props & { maxScale?: number }) {
  const n = values.length;
  const pad = 14;
  const top = regions.length ? 40 : 12;
  const slots = Math.max(n + (pointers.some((p) => p.index >= n) ? 1 : 0), 1);
  const byIndex = new Map<number, string[]>();
  for (const p of pointers) byIndex.set(p.index, [...(byIndex.get(p.index) ?? []), p.label]);
  const maxStack = Math.max(0, ...[...byIndex.values()].map((v) => v.length));
  const width = pad * 2 + slots * cell;
  const height = top + cell + 22 + (maxStack ? 26 + maxStack * 18 : 0) + 6;
  const cx = (i: number) => pad + i * cell + cell / 2;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      width="100%"
      style={{ maxWidth: width * maxScale }}
      role="img"
      aria-label={title ?? `Mảng gồm ${n} phần tử: ${values.join(', ')}`}
    >
      {regions.map((r, k) =>
        r.to >= r.from ? (
          <g key={k}>
            <path
              d={`M${pad + r.from * cell + 4},${top - 6} v-8 H${pad + (r.to + 1) * cell - 4} v8`}
              fill="none"
              className="svg-line"
              strokeWidth={1.4}
            />
            <text x={(pad + r.from * cell + pad + (r.to + 1) * cell) / 2} y={top - 19} textAnchor="middle" fontSize={13} className="svg-muted">
              {r.label}
            </text>
          </g>
        ) : null,
      )}
      {values.map((v, i) => (
        <RoleBox key={i} x={pad + i * cell + 2} y={top} w={cell - 4} h={cell - 4} role={roles[i] ?? 'chua-xet'} text={v} fontSize={values.some((x) => String(x).length > 3) ? 13 : 16} />
      ))}
      {Array.from({ length: n }, (_, i) => (
        <text key={i} x={cx(i)} y={top + cell + 12} textAnchor="middle" fontSize={11} className="svg-muted" fontFamily="var(--font-mono)">
          {indexLabel ? indexLabel(i) : i}
        </text>
      ))}
      {[...byIndex.entries()].map(([i, labels]) => (
        <g key={i}>
          <path d={`M${cx(i)},${top + cell + 36} v-14`} className="svg-line" strokeWidth={1.6} />
          <path d={`M${cx(i) - 5},${top + cell + 26} L${cx(i)},${top + cell + 18} L${cx(i) + 5},${top + cell + 26} z`} className="svg-accent" />
          {labels.map((lb, k) => (
            <text key={lb} x={cx(i)} y={top + cell + 52 + k * 18} textAnchor="middle" fontSize={14} fontWeight={700} className="svg-accent" fontFamily="var(--font-mono)">
              {lb}
            </text>
          ))}
        </g>
      ))}
    </svg>
  );
}

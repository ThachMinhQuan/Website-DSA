import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import type { Role } from '../../engine/types';
import { GridView } from '../../renderers/GridView';
import type { C8Input, C8State } from './trace';

export function C8View({ step }: ViewProps<C8Input, C8State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  const n = s.n;
  const b = n === 4 ? 2 : 3;
  const values: string[][] = [];
  const roles = new Map<string, Role>();
  for (let r = 0; r < n; r++) {
    const row: string[] = [];
    for (let c = 0; c < n; c++) {
      const key = `${r},${c}`;
      const v = s.g[r][c];
      const k = s.counts?.[r][c];
      row.push(v > 0 ? String(v) : k !== null && k !== undefined ? `·${k}` : '');
      const mark = rm.get(`cell:${key}`);
      if (mark) roles.set(key, mark);
      else if (v > 0 && !s.given[r][c]) roles.set(key, 'da-chot');
      else if (v === 0 && k === 0) roles.set(key, 'loai');
    }
    values.push(row);
  }
  const size = n === 4 ? 48 : 36;
  return (
    <div className="space-y-2">
      <GridView
        values={values}
        roles={roles}
        rowHeaders={Array.from({ length: n }, (_, i) => `hàng ${i + 1}`)}
        colHeaders={Array.from({ length: n }, (_, i) => String(i + 1))}
        cellW={size}
        cellH={size}
        title={`Sudoku ${n} × ${n}`}
      />
      <p className="text-xs text-muted">
        Ô viền thường là số đề cho, ô xanh là số code điền. Ô ghi ·k là ô trống còn k số điền được. Khối {b} × {b}: hàng {Array.from({ length: b }, (_, i) => `${i * b + 1}–${i * b + b}`).join(', ')} và
        cột tương ứng.
      </p>
      <p className="text-sm">
        Lời gọi: <span className="font-mono font-bold">{s.calls}</span>, quay lui: <span className="font-mono font-bold">{s.backs}</span>
      </p>
    </div>
  );
}

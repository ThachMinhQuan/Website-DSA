import type { ViewProps } from '../../components/sim-types';
import type { Role } from '../../engine/types';
import { GridView } from '../../renderers/GridView';
import type { A4Input, A4State } from './trace';

const COLS = 10;

export function A4View({ step }: ViewProps<A4Input, A4State, undefined>) {
  const s = step.state;
  const rows = Math.ceil(s.n / COLS);
  const values: string[][] = [];
  const roles = new Map<string, Role>();
  for (const m of step.marks) {
    const v = Number(m.target.slice(2));
    roles.set(`${Math.floor((v - 1) / COLS)},${(v - 1) % COLS}`, m.role);
  }
  for (let r = 0; r < rows; r++) {
    const row: string[] = [];
    for (let c = 0; c < COLS; c++) {
      const v = r * COLS + c + 1;
      row.push(v <= s.n ? String(v) : '');
    }
    values.push(row);
  }
  return (
    <div>
      <p className="font-mono text-sm mb-2">
        {s.done ? (
          <>
            Có <b>{s.pi}</b> số nguyên tố ≤ {s.n}
          </>
        ) : s.i !== null ? (
          <>
            i = <b>{s.i}</b>
            {s.j !== null && (
              <>
                , đang gạch j = <b>{s.j}</b>
              </>
            )}
            {s.sure > 2 && s.sure <= s.n && <span className="text-muted">, mọi số chưa gạch &lt; {s.sure} đã chắc là nguyên tố</span>}
          </>
        ) : (
          'Chưa gạch số nào'
        )}
      </p>
      <GridView title={`Lưới số từ 1 đến ${s.n}`} values={values} roles={roles} cellW={46} cellH={38} />
    </div>
  );
}

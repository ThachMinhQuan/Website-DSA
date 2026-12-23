import type { ViewProps } from '../../components/sim-types';
import type { Role } from '../../engine/types';
import { GridView } from '../../renderers/GridView';
import type { E7Input, E7State } from './trace';

export function E7View({ step }: ViewProps<E7Input, E7State, undefined>) {
  const s = step.state;
  const roles = new Map<string, Role>();
  for (const m of step.marks) if (m.target.startsWith('cell:')) roles.set(m.target.slice(5), m.role);
  const values = s.table.map((row) => row.map((x) => (x === null ? '' : String(x))));
  const cols = Array.from({ length: s.W + 1 }, (_, j) => String(j));

  return (
    <div>
      <ul className="flex flex-wrap gap-2 mb-3 text-sm" aria-label="Danh sách vật">
        {s.w.slice(1).map((wi, k) => {
          const i = k + 1;
          const cur = s.i === i;
          const taken = s.chosen.includes(i);
          return (
            <li
              key={i}
              className={`font-mono px-2 py-1 rounded-md border ${cur ? 'border-[var(--r-dang-xet-s)] bg-[var(--r-dang-xet-f)] border-2' : taken ? 'border-[var(--r-ket-qua-s)] bg-[var(--r-ket-qua-f)]' : 'border-line bg-paper'}`}
            >
              {taken && <span aria-hidden>★ </span>}
              vật {i}: w={wi}, v={s.v[i]}
              {taken && <span className="sr-only"> (được chọn)</span>}
            </li>
          );
        })}
        <li className="font-mono px-2 py-1">W = {s.W}</li>
      </ul>
      {s.mode === '2d' ? (
        <GridView
          values={values}
          roles={roles}
          arrows={s.arrows}
          rowHeaders={values.map((_, i) => (i === 0 ? 'i=0' : `i=${i}`))}
          colHeaders={cols}
          corner="i \ j"
          cellW={38}
          cellH={32}
          title={`Bảng dp ${s.n + 1} hàng, ${s.W + 1} cột`}
        />
      ) : (
        <GridView
          values={values}
          roles={roles}
          arrows={s.arrows}
          rowHeaders={['trước', 'f']}
          colHeaders={cols}
          corner="j"
          cellW={38}
          cellH={34}
          title={`Mảng f gồm ${s.W + 1} ô`}
        />
      )}
      {s.mode === '1d' && <p className="text-xs text-muted mt-1">Hàng "trước" là f trước khi xét vật hiện tại, chỉ để đối chiếu. Ô viền đôi là ô đã cập nhật trong lượt này.</p>}
    </div>
  );
}

import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import type { Role } from '../../engine/types';
import { ArrayView } from '../../renderers/ArrayView';
import { GridView } from '../../renderers/GridView';
import type { E14Input, E14State } from './trace';

export function E14View({ step }: ViewProps<E14Input, E14State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  if (!s.K) return <p className="text-sm">Đáp án: {step.vars['đáp án']}</p>;
  const neg = s.N.startsWith('-');
  const roles = new Map<string, Role>();
  s.rows.forEach((row, p) =>
    row.forEach((_, k) => {
      const r = rm.get(`f:${p},${k}`);
      if (r) roles.set(`${p},${k}`, r);
    }),
  );
  const digits = neg ? [] : [...s.N];
  return (
    <div className="space-y-3">
      <p className="text-sm">
        Đang tính <b>dem({s.N})</b> (N = {s.which}).
        {s.demB && <span className="text-muted"> dem(B) = {s.demB}.</span>}
        {s.demA && <span className="text-muted"> dem(A − 1) = {s.demA}.</span>}
      </p>
      {digits.length > 0 && (
        <ArrayView
          values={digits}
          roles={digits.map((_, i) => (i < s.pos ? 'da-chot' : i === s.pos ? 'dang-xet' : undefined))}
          pointers={s.pos < digits.length ? [{ index: s.pos, label: 'chữ số' }] : []}
          indexLabel={(i) => String(i + 1)}
          cell={40}
          maxScale={1.1}
          title="Các chữ số của N"
        />
      )}
      {s.rows.length > 0 && (
        <GridView
          values={s.rows}
          roles={roles}
          rowHeaders={s.rows.map((_, p) => (p === 0 ? '∅' : s.N.slice(0, p)))}
          colHeaders={[...Array.from({ length: s.K }, (_, r) => `dư ${r}`), 'bám']}
          corner="tiền tố"
          cellW={48}
          cellH={30}
          title="Số tiền tố tự do theo số dư; cột cuối là dư của tiền tố bám chặn trên"
        />
      )}
    </div>
  );
}

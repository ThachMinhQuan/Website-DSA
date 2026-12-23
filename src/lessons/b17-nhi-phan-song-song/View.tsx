import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import type { Role } from '../../engine/types';
import { ArrayView } from '../../renderers/ArrayView';
import { GridView } from '../../renderers/GridView';
import type { B17Input, B17State } from './trace';

export function B17View({ step }: ViewProps<B17Input, B17State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  const n = s.need.length;
  const m = s.days.length;
  // lưới: hàng = cây, cột = ngày 1..m và cột m + 1 ("không bao giờ")
  const values: string[][] = [];
  const roles = new Map<string, Role>();
  for (let i = 0; i < n; i++) {
    const row: string[] = [];
    for (let d = 1; d <= m + 1; d++) {
      const inside = s.lo[i] <= d && d <= s.hi[i];
      const fixed = s.lo[i] === s.hi[i];
      row.push(s.mid[i] === d ? 'mid' : fixed && d === s.lo[i] ? '✓' : '');
      const mark = rm.get(`g:${i},${d}`);
      roles.set(`${i},${d - 1}`, mark ?? (fixed && d === s.lo[i] ? 'ket-qua' : inside ? 'so-sanh' : 'loai'));
    }
    values.push(row);
  }
  return (
    <div className="space-y-3">
      <p className="text-sm text-muted">
        Vòng {s.round}
        {s.day > 0 ? `, đang quét ngày ${s.day}` : ''}. Mỗi hàng là khoảng đáp án [lo, hi] của một cây (ô viền gạch); cột cuối "∞" nghĩa là không bao giờ đủ.
      </p>
      <GridView
        values={values}
        roles={roles}
        rowHeaders={s.need.map((_, i) => `cây ${i + 1}`)}
        colHeaders={[...s.days.map((_, d) => String(d + 1)), '∞']}
        cellW={44}
        cellH={32}
        title="Khoảng đáp án của từng cây"
      />
      <div>
        <p className="text-sm text-muted">Nước đã nhận trong lần quét này (trên ô) so với nhu cầu (dưới ô)</p>
        <ArrayView
          values={s.water}
          roles={s.water.map((_, i) => rm.get(`w:${i}`) ?? (i === s.checking ? 'dang-xet' : undefined))}
          indexLabel={(i) => `cần ${s.need[i]}`}
          cell={52}
          maxScale={1.2}
          title="Nước hiện tại"
        />
      </div>
      <p className="text-sm font-mono">
        Ngày tưới:{' '}
        {s.days.map(([l, r, v], d) => (
          <span key={d} className={d + 1 === s.day ? 'font-bold svg-accent' : d + 1 < s.day ? 'text-muted' : ''}>
            {d > 0 ? ' · ' : ''}
            {d + 1}:[{l},{r}]+{v}
          </span>
        ))}
      </p>
    </div>
  );
}

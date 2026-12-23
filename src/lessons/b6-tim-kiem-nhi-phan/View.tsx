import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import { ArrayView, type Pointer, type Region } from '../../renderers/ArrayView';
import type { B6Input, B6State } from './trace';

export function B6View({ step }: ViewProps<B6Input, B6State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  const roles = s.a.map((_, i) => rm.get(`a:${i}`));
  const pointers: Pointer[] = [];
  const regions: Region[] = [];
  if (s.mode === 'linear') {
    if (s.i !== null) pointers.push({ index: s.i, label: 'i' });
  } else if (s.lo !== null && s.hi !== null) {
    pointers.push({ index: s.lo, label: 'lo' });
    pointers.push({ index: s.hi, label: 'hi' });
    if (s.mid !== null) pointers.push({ index: s.mid, label: 'mid' });
    const lt = s.mode === 'lower' ? '< x' : '≤ x';
    const ge = s.mode === 'lower' ? '≥ x' : '> x';
    regions.push({ from: 0, to: s.lo - 1, label: lt });
    regions.push({ from: s.hi, to: s.a.length - 1, label: ge });
  }
  return (
    <div>
      <p className="font-mono text-sm mb-2">
        Tìm {s.mode === 'upper' ? 'vị trí đầu tiên > ' : 'vị trí đầu tiên ≥ '}
        <span className="font-bold">x = {s.x}</span>
        {s.mode !== 'linear' && s.lo !== null && (
          <span className="text-muted">

            , vùng chưa xét [{s.lo}, {s.hi}) có {Math.max(0, (s.hi ?? 0) - s.lo)} phần tử
          </span>
        )}
      </p>
      <ArrayView values={s.a} roles={roles} pointers={pointers} regions={regions} />
    </div>
  );
}

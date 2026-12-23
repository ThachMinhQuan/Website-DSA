import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import { ArrayView, type Pointer, type Region } from '../../renderers/ArrayView';
import type { B3Input, B3State } from './trace';

export function B3View({ step }: ViewProps<B3Input, B3State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  const n = s.a.length;
  const roles = s.a.map((_, x) => rm.get(`a:${x}`));
  const pointers: Pointer[] = [];
  if (s.i !== null && s.i <= n) pointers.push({ index: Math.min(s.i, n), label: 'i' });
  if (s.j !== null && s.j >= 0) pointers.push({ index: s.j, label: 'j' });
  if (s.k !== null) pointers.push({ index: s.k, label: 'k' });
  const regions: Region[] = [];
  if (s.phase === 'partition' && s.i !== null && s.j !== null) {
    regions.push({ from: s.l, to: Math.min(s.i, s.r + 1) - 1, label: '≤ p' });
    regions.push({ from: Math.max(s.j, s.l - 1) + 1, to: s.r, label: '≥ p' });
  } else if (s.phase !== 'done') regions.push({ from: s.l, to: s.r, label: `[${s.l}, ${s.r}]` });
  return (
    <div className="grid gap-2">
      <p className="font-mono text-sm">
        {s.mode === 'sort' ? (
          <>Ngăn xếp đệ quy: {s.stack.length ? s.stack.map(([l, r]) => `[${l}, ${r}]`).join(' → ') : '–'}</>
        ) : (
          <>
            Tìm phần tử nhỏ thứ {(s.k ?? 0) + 1} (vị trí k = {s.k}); vùng tìm a[{s.l}..{s.r}]
          </>
        )}
      </p>
      {s.p !== null && (
        <p className="font-mono text-[0.95rem]">
          chốt p = <b>{s.p}</b>
        </p>
      )}
      <ArrayView values={s.a} roles={roles} pointers={pointers} regions={regions} cell={n > 12 ? 40 : 48} title="Dãy đang phân hoạch" />
      {s.answer !== null && (
        <p className="text-[0.95rem]">
          Phần tử nhỏ thứ {(s.k ?? 0) + 1} là <b>{s.answer}</b>.
        </p>
      )}
    </div>
  );
}

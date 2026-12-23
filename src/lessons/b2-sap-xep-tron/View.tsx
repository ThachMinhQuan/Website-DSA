import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import { ArrayView, type Pointer, type Region } from '../../renderers/ArrayView';
import type { B2Input, B2State } from './trace';

export function B2View({ step }: ViewProps<B2Input, B2State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  const n = s.a.length;
  const roles = s.a.map((_, k) => rm.get(`a:${k}`));
  const tRoles = s.tmp.map((_, k) => rm.get(`t:${k}`));
  const pointers: Pointer[] = [];
  if (s.i !== null && s.i < s.m) pointers.push({ index: s.i, label: 'i' });
  if (s.j !== null && s.j < s.r) pointers.push({ index: s.j, label: 'j' });
  const regions: Region[] = [];
  if (!s.done) {
    if (s.merging) {
      regions.push({ from: s.l, to: s.m - 1, label: 'trái' });
      regions.push({ from: s.m, to: s.r - 1, label: 'phải' });
    } else regions.push({ from: s.l, to: s.r - 1, label: `[${s.l}, ${s.r})` });
  }
  const cell = n > 12 ? 40 : 48;
  return (
    <div className="grid gap-2">
      <p className="font-mono text-sm">
        Ngăn xếp đệ quy:{' '}
        {s.stack.length ? s.stack.map(([l, r]) => `[${l}, ${r})`).join(' → ') : '–'}
      </p>
      <div>
        <p className="text-sm text-muted mb-1">Mảng a{s.merging ? ': ô gạch là phần tử đã được lấy ra' : ''}</p>
        <ArrayView values={s.a} roles={roles} pointers={pointers} regions={regions} cell={cell} title="Mảng a" />
      </div>
      {s.merging && (
        <div>
          <p className="text-sm text-muted mb-1">Mảng tạm tmp: kết quả trộn</p>
          <ArrayView values={s.tmp.map((v) => (v === null ? '' : v))} roles={tRoles} cell={cell} title="Mảng tạm" />
        </div>
      )}
      <p className="font-mono text-[0.95rem]">
        Nghịch thế đã đếm: <b>{s.inv}</b>
      </p>
    </div>
  );
}

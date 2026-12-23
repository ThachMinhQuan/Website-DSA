import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import { ArrayView, type Pointer, type Region } from '../../renderers/ArrayView';
import type { B1Input, B1State } from './trace';

export function B1View({ step }: ViewProps<B1Input, B1State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  const roles = s.a.map((_, k) => rm.get(`a:${k}`));
  const pointers: Pointer[] = [];
  if (s.i !== null) pointers.push({ index: s.i, label: 'i' });
  if (s.j !== null && s.j >= 0) pointers.push({ index: s.j, label: 'j' });
  if (s.best !== null) pointers.push({ index: s.best, label: 'best' });
  const regions: Region[] = [];
  if (s.sortedTo >= s.sortedFrom) regions.push({ from: s.sortedFrom, to: s.sortedTo, label: s.done ? 'đã sắp xong' : 'đã sắp' });
  const note =
    s.mode === 'bubble'
      ? 'Đã sắp ở cuối: mỗi lượt chốt thêm một phần tử lớn nhất.'
      : s.mode === 'selection'
        ? 'Đã sắp ở đầu: đó là các phần tử nhỏ nhất, đã ở đúng vị trí cuối cùng.'
        : 'Đã sắp ở đầu: đúng thứ tự với nhau, nhưng có thể còn phần tử chen vào sau.';
  return (
    <div className="grid gap-2">
      <p className="text-sm text-muted">{note}</p>
      {s.mode === 'insertion' && (
        <p className="font-mono text-[0.95rem]">
          key trên tay: <b>{s.key ?? '–'}</b>
          {s.key !== null && <span className="text-muted"> (ô trống là chỗ key vừa rời đi hoặc chỗ vừa dời phần tử)</span>}
        </p>
      )}
      <ArrayView values={s.a.map((v) => (v === null ? '' : v))} roles={roles} pointers={pointers} regions={regions} title="Dãy đang sắp xếp" />
    </div>
  );
}

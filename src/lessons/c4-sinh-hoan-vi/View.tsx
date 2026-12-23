import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import { ArrayView } from '../../renderers/ArrayView';
import type { C4Input, C4State } from './trace';

export function C4View({ step }: ViewProps<C4Input, C4State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  const n = s.a.length;
  const pointers = [...(s.i >= 0 && !s.done ? [{ index: s.i, label: 'i' }] : []), ...(s.j >= 0 && !s.done ? [{ index: s.j, label: 'j' }] : [])];
  const regions = s.tail >= 0 && s.tail < n && !s.done ? [{ from: s.tail, to: n - 1, label: 'đuôi giảm dần' }] : [];
  return (
    <div className="space-y-3">
      <ArrayView values={s.a} roles={s.a.map((_, x) => rm.get(`a:${x}`))} pointers={pointers} regions={regions} cell={48} title="Hoán vị hiện tại" />
      <div>
        <p className="text-sm text-muted mb-1">Các hoán vị đã in</p>
        <ol className="text-sm font-mono list-decimal pl-6">
          {s.out.map((p, k) => (
            <li key={k}>{p}</li>
          ))}
          {s.out.length === 0 && <li className="list-none -ml-6 text-muted">(chưa có)</li>}
        </ol>
      </div>
    </div>
  );
}

import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import { ArrayView } from '../../renderers/ArrayView';
import type { B14Input, B14State } from './trace';

export function B14View({ step }: ViewProps<B14Input, B14State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  const n = s.a.length;
  const regions = [
    ...(s.half > 0 ? [{ from: 0, to: s.half - 1, label: 'nửa trái → A' }] : []),
    { from: s.half, to: n - 1, label: 'nửa phải → B' },
  ];
  const mask = (m: string) => (m === '' ? '∅' : m);
  return (
    <div className="space-y-3">
      <ArrayView values={s.a} roles={s.a.map((_, i) => rm.get(`x:${i}`))} regions={regions} cell={44} title="Dãy a chia đôi" />
      <div>
        <p className="text-sm text-muted">
          A: tổng tập con nửa trái{s.sorted ? ' (đã sắp xếp)' : ''}; nhãn dưới ô là tập con dạng bit
        </p>
        <ArrayView
          values={s.A.map((x) => x.s)}
          roles={s.A.map((_, i) => rm.get(`A:${i}`))}
          pointers={s.i >= 0 ? [{ index: s.i, label: 'i' }] : []}
          indexLabel={(i) => mask(s.A[i]?.mask ?? '')}
          cell={36}
          title="Danh sách A"
        />
      </div>
      <div>
        <p className="text-sm text-muted">
          B: tổng tập con nửa phải{s.sorted ? ' (đã sắp xếp)' : ''}
          {s.sorted && s.j >= 0 ? `; j = ${s.j}, các ô trước j ghép được với A[i]` : ''}
        </p>
        <ArrayView
          values={s.B.map((x) => x.s)}
          roles={s.B.map((_, i) => rm.get(`B:${i}`))}
          pointers={s.sorted && s.j >= 0 ? [{ index: s.j, label: 'j' }] : []}
          indexLabel={(i) => mask(s.B[i]?.mask ?? '')}
          cell={36}
          title="Danh sách B"
        />
      </div>
      <p className="text-sm">
        S = {s.S}, đã đếm: <b>{s.count}</b>
      </p>
    </div>
  );
}

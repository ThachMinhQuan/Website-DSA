import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import { ArrayView, type Pointer } from '../../renderers/ArrayView';
import { GrowthChart } from '../../renderers/GrowthChart';
import type { A1Input, A1State } from './trace';

export function A1View({ step }: ViewProps<A1Input, A1State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  const n = s.a.length;
  const pointers: Pointer[] = [];
  if (s.i !== null) pointers.push({ index: s.i, label: 'i' });
  if (s.j !== null) pointers.push({ index: s.j, label: 'j' });
  const naive = s.mode === 'naive';
  return (
    <div className="grid gap-4">
      <div>
        <p className="font-mono text-sm mb-1">
          S = {s.S}, ans = <b>{s.ans}</b>
        </p>
        <ArrayView values={s.a} roles={s.a.map((_, k) => rm.get(`a:${k}`))} pointers={pointers} cell={n > 20 ? 34 : 44} />
        {s.cnt && (
          <div className="mt-2">
            <p className="text-sm mb-1">Mảng đếm cnt[v]: số phần tử bằng v đã gặp</p>
            <ArrayView values={s.cnt} roles={s.cnt.map((_, v) => rm.get(`c:${v}`))} cell={30} title="Mảng đếm cnt" />
          </div>
        )}
      </div>
      <div className="max-w-[30rem]">
        <p className="text-sm mb-1">
          Số lần kiểm tra đến lúc này: <b className="font-mono">{s.ops}</b>
          <span className="text-muted"> (chấm tròn, với n = {n})</span>
        </p>
        <GrowthChart maxN={30} points={[{ n: Math.max(1, n), v: Math.max(1, s.ops), label: String(s.ops) }]} highlight={[naive ? 'n²' : 'n']} />
      </div>
    </div>
  );
}

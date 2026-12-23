import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import { ArrayView } from '../../renderers/ArrayView';
import type { B15Input, B15State } from './trace';

export function B15View({ step }: ViewProps<B15Input, B15State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  const n = s.a.length;
  const nb = s.blk.length;
  // nhãn vùng chỉ vẽ khi khối đủ rộng để chữ không chồng nhau
  const regions = s.B >= 2 ? Array.from({ length: nb }, (_, b) => ({ from: b * s.B, to: Math.min(n, (b + 1) * s.B) - 1, label: `khối ${b}` })) : [];
  const q = s.cur >= 0 ? s.qs[s.cur] : null;
  return (
    <div className="space-y-3">
      <p className="text-sm text-muted">
        n = {n}, cỡ khối B = {s.B}, số khối {nb}
        {q ? `. Thao tác ${s.cur + 1}: ${q[0] === 1 ? `gán a[${q[1]}] = ${q[2]}` : `tổng [${q[1]}, ${q[2]}]`}` : ''}
      </p>
      <ArrayView values={s.a} roles={s.a.map((_, i) => rm.get(`a:${i}`))} regions={regions} indexLabel={(i) => String(i + 1)} cell={nb > 10 ? 34 : 40} title="Dãy a chia khối" />
      <ArrayView
        values={s.blk.map((v) => (v === null ? '' : v))}
        roles={s.blk.map((_, b) => rm.get(`blk:${b}`))}
        indexLabel={(b) => `khối ${b}`}
        cell={nb > 10 ? 34 : 44}
        maxScale={1}
        title="Tổng từng khối"
      />
      <p className="text-sm">
        {s.s !== null ? (
          <>
            Tổng tạm: <b>{s.s}</b>.{' '}
          </>
        ) : null}
        Đã in: <b className="font-mono">{s.answers.length ? s.answers.join(' ') : '(chưa có)'}</b>
      </p>
    </div>
  );
}

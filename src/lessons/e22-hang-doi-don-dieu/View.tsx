import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import type { Role } from '../../engine/types';
import { ArrayView, type Region } from '../../renderers/ArrayView';
import type { E22Input, E22State } from './trace';

export function E22View({ step }: ViewProps<E22Input, E22State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  if (!s.a.length) return <p className="text-sm">{step.message}</p>;
  const n = s.a.length;
  const inDq = new Set(s.dq);
  const final = step.anchor === 'in-kq';
  const dpRoles: (Role | undefined)[] = s.dp.map((x, t) => rm.get(`d:${t}`) ?? (s.mode === 'deque' && inDq.has(t) && !final ? 'so-sanh' : x !== null ? 'da-chot' : undefined));
  const aRoles: (Role | undefined)[] = s.a.map((_, t) => (t === s.i && !final ? 'dang-xet' : undefined));
  const regions: Region[] = [];
  if (!final && s.i > 0) regions.push({ from: Math.max(0, s.i - s.k), to: s.i - 1, label: `cửa sổ ${s.k} ô` });
  const big = Math.max(...s.a.map((x) => String(x).length), ...s.dp.map((x) => (x === null ? 1 : String(x).length)));
  const cell = Math.max(n > 12 ? 38 : 44, big * 10 + 12);
  const dqRoles: (Role | undefined)[] = s.dq.map((t) => (t === s.i ? 'dang-xet' : 'so-sanh'));
  return (
    <div className="space-y-3">
      <ArrayView values={s.a.map(String)} roles={aRoles} indexLabel={(t) => String(t + 1)} cell={cell} maxScale={1.1} title="Điểm a của từng ô đá" />
      <ArrayView
        values={s.dp.map((x) => (x === null ? '' : String(x)))}
        roles={dpRoles}
        regions={regions}
        pointers={final ? [] : [{ index: s.i, label: 'i' }]}
        indexLabel={(t) => String(t + 1)}
        cell={cell}
        maxScale={1.1}
        title="dp: tổng lớn nhất khi đứng ở ô đó"
      />
      {s.mode === 'deque' && (
        <div>
          <p className="text-sm mb-1">Deque (đầu bên trái), dp giảm dần:</p>
          {s.dq.length ? (
            <ArrayView
              values={s.dq.map((t) => String(s.dp[t] ?? ''))}
              roles={dqRoles}
              indexLabel={(p) => `ô ${s.dq[p] + 1}`}
              pointers={[{ index: 0, label: 'đầu' }]}
              cell={cell}
              maxScale={1.1}
              title="Deque các ứng viên"
            />
          ) : (
            <p className="text-sm text-muted">Rỗng</p>
          )}
        </div>
      )}
      <p className="text-sm text-muted">Ô gạch: ứng viên còn trong deque (hoặc đang so sánh); ô mờ gạch chéo: vừa bị bỏ.</p>
    </div>
  );
}

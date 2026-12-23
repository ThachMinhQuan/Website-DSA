import type { ViewProps } from '../../components/sim-types';
import type { Role } from '../../engine/types';
import { PlaneView, PPoint, PSeg } from '../../renderers/PlaneView';
import { half, type K8Input, type K8State } from './trace';

export function K8View({ step }: ViewProps<K8Input, K8State, undefined>) {
  const s = step.state;
  if (!s.t.length) return <p className="text-sm">{step.message}</p>;
  const R = Math.max(...s.t.map((p) => Math.hypot(p.x, p.y))) * 1.15;
  const cur = s.t.find((p) => p.id === s.cur) ?? null;
  const rank = new Map(s.order.map((id, k) => [id, k + 1]));
  const showHalf = s.order.length === 0;
  return (
    <div className="space-y-2">
      <PlaneView fit={[...s.t.map((p) => [p.x, p.y] as [number, number]), [R, 0], [-R, 0], [0, R], [0, -R]]} axes label="Gốc toạ độ, các mục tiêu và tia quét">
        {(P) => (
          <>
            <PSeg P={P} a={[0, 0]} b={[R, 0]} role="so-sanh" />
            {cur && <PSeg P={P} a={[0, 0]} b={[(cur.x / Math.hypot(cur.x, cur.y)) * R, (cur.y / Math.hypot(cur.x, cur.y)) * R]} role="dang-xet" arrow />}
            {s.t.map((p) => {
              const r = rank.get(p.id);
              const role: Role = p.id === s.cur ? 'ket-qua' : p.id === s.prev ? 'so-sanh' : r ? 'da-chot' : showHalf ? (half(p) === 0 ? 'dang-xet' : 'chua-xet') : 'chua-xet';
              return <PPoint key={p.id} P={P} x={p.x} y={p.y} role={role} label={`#${p.id}${r ? ` →${r}` : ''}`} r={5} />;
            })}
            <circle cx={P.X(0)} cy={P.Y(0)} r={4} fill="currentColor" />
          </>
        )}
      </PlaneView>
      <div className="text-sm">
        <span className="text-muted">Thứ tự quét: </span>
        <span className="font-mono font-bold">{s.order.join(' ') || '∅'}</span>
      </div>
      <p className="text-xs text-muted">
        Nét đứt vàng: tia +x, nơi tia quét bắt đầu (thuộc nửa trên). Mũi tên xanh đậm: tia đang chỉ vào mục tiêu đỏ; vàng là mục tiêu đứng ngay trước. Nhãn "→k": thứ tự bị quét.
      </p>
    </div>
  );
}

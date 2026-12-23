import type { ViewProps } from '../../components/sim-types';
import type { Role } from '../../engine/types';
import { PlaneView, PPoint, PSeg } from '../../renderers/PlaneView';
import type { K2Input, K2State } from './trace';

const ROLE: Record<string, Role> = { T: 'da-chot', P: 'ket-qua', S: 'dang-xet', Q: 'so-sanh' };

export function K2View({ step }: ViewProps<K2Input, K2State, undefined>) {
  const s = step.state;
  if (!s.pts.length) return <p className="text-sm">{step.message}</p>;
  const { pts, i } = s;
  return (
    <div className="space-y-2">
      <PlaneView fit={pts} axes label="Đường gấp khúc và hướng rẽ tại từng đỉnh">
        {(P) => (
          <>
            {pts.slice(1).map((p, k) => {
              const active = i >= 0 && (k === i - 1 || k === i);
              return <PSeg key={k} P={P} a={pts[k]} b={p} role={active ? (k === i - 1 ? 'dang-xet' : 'so-sanh') : 'chua-xet'} arrow />;
            })}
            {pts.map((p, k) => {
              const ch = k >= 1 && k - 1 < s.s.length ? s.s[k - 1] : null;
              const role: Role = k === i ? 'dang-xet' : ch ? ROLE[ch] : 'chua-xet';
              return <PPoint key={k} P={P} x={p[0]} y={p[1]} role={role} label={`P${k + 1}${ch ? ` ${ch}` : ''}`} dy={-8 - (k % 2) * 4} />;
            })}
          </>
        )}
      </PlaneView>
      <div className="grid gap-1 text-sm sm:grid-cols-3">
        <div>
          <span className="text-muted">Xâu hướng: </span>
          <span className="font-mono font-bold">{s.s || '∅'}</span>
        </div>
        <div>
          <span className="text-muted">Rẽ trái: </span>
          <span className="font-mono">{s.trai}</span>
        </div>
        <div>
          <span className="text-muted">Rẽ phải: </span>
          <span className="font-mono">{s.phai}</span>
        </div>
      </div>
      <p className="text-xs text-muted">Mũi tên xanh đậm: u (đang đi); đứt nét vàng: v (sắp đi). Nhãn đỉnh: T rẽ trái (xanh lá), P rẽ phải (đỏ), S đi thẳng, Q quay đầu.</p>
    </div>
  );
}

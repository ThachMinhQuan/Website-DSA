import type { ViewProps } from '../../components/sim-types';
import { PlaneView, PPoint, PPoly, PSeg } from '../../renderers/PlaneView';
import type { HP, K12Input, K12State, Pt } from './trace';

/** Phần của đường thẳng h nằm trong hình vuông |x|, |y| ≤ M (Liang–Barsky), theo chiều của h. */
function cut(h: HP, M: number): [Pt, Pt] | null {
  let t0 = -Infinity;
  let t1 = Infinity;
  for (const [p, q] of [
    [h.dx, M - h.ax],
    [-h.dx, M + h.ax],
    [h.dy, M - h.ay],
    [-h.dy, M + h.ay],
  ]) {
    if (p === 0) {
      if (q < 0) return null;
    } else if (p > 0) t1 = Math.min(t1, q / p);
    else t0 = Math.max(t0, q / p);
  }
  if (t0 >= t1) return null;
  return [
    [h.ax + h.dx * t0, h.ay + h.dy * t0],
    [h.ax + h.dx * t1, h.ay + h.dy * t1],
  ];
}

export function K12View({ step }: ViewProps<K12Input, K12State, undefined>) {
  const s = step.state;
  if (!s.hp.length) return <p className="text-sm">{step.message}</p>;
  const { L, n } = s;
  const M = L + 0.8;
  const inDq = new Set(s.dq);
  const fit: Pt[] = [
    [-M, -M],
    [M, M],
  ];
  const box: Pt[] = [
    [L, -L],
    [L, L],
    [-L, L],
    [-L, -L],
  ];
  const userLines = s.hp.filter((h) => h.id <= n);
  return (
    <div className="space-y-2">
      <PlaneView fit={fit} axes label="Bản đồ, các đường có hướng và miền an toàn đang bị cắt dần">
        {(P) => (
          <>
            <PPoly P={P} pts={box} role="chua-xet" fillOpacity={0.05} />
            {s.region.length >= 3 && <PPoly P={P} pts={s.region} role={s.done ? 'ket-qua' : 'da-chot'} fillOpacity={s.done ? 0.3 : 0.22} />}
            {s.hp.map((h) => {
              if (h.id > n) {
                // cạnh bản đồ: chỉ tô khi đang ở trong deque hoặc đang xét
                if (!inDq.has(h.id) && h.id !== s.cur) return null;
                return <PSeg key={h.id} P={P} a={[h.ax, h.ay]} b={[h.ax + h.dx, h.ay + h.dy]} role={h.id === s.cur ? 'so-sanh' : 'dang-xet'} />;
              }
              const seg = cut(h, M);
              if (!seg) return null;
              const role = h.id === s.cur ? 'so-sanh' : inDq.has(h.id) ? 'dang-xet' : 'loai';
              return <PSeg key={h.id} P={P} a={seg[0]} b={seg[1]} role={role} arrow />;
            })}
            {userLines.map((h) => {
              const seg = cut(h, M);
              if (!seg) return null;
              // nhãn đặt gần đầu mũi tên, lệch sang bên trái đường (phía được phép)
              const len = Math.hypot(h.dx, h.dy);
              const t = 0.82 - 0.14 * ((h.id - 1) % 3); // đường trùng nhau thì nhãn không đè lên nhau
              const x = seg[0][0] + (seg[1][0] - seg[0][0]) * t - (h.dy / len) * 0.55;
              const y = seg[0][1] + (seg[1][1] - seg[0][1]) * t + (h.dx / len) * 0.55;
              return (
                <text key={`l${h.id}`} x={P.X(x)} y={P.Y(y) + 4} fontSize={12} fontWeight={700} textAnchor="middle" fill="currentColor">
                  {h.id}
                </text>
              );
            })}
            {s.vtx && <PPoint P={P} x={s.vtx[0]} y={s.vtx[1]} role={s.vtxOk ? 'da-chot' : 'ket-qua'} r={6} />}
          </>
        )}
      </PlaneView>
      <div className="flex flex-wrap gap-x-6 gap-y-1 text-sm">
        <div>
          <span className="text-muted">Thứ tự theo góc: </span>
          <span className="font-mono">
            {s.order.map((id, k) => (
              <span key={k} className={id === s.cur ? 'font-bold underline' : ''}>
                {k ? ' ' : ''}
                {id}
              </span>
            ))}
          </span>
        </div>
        <div>
          <span className="text-muted">Deque: </span>
          <span className="font-mono font-bold">[{s.dq.join(' ')}]</span>
        </div>
      </div>
      <p className="text-xs text-muted">
        Mỗi đường có mũi tên chỉ hướng, phần được phép ở bên trái (phía có số thứ tự). Vàng: đường đang xét. Xanh đậm: đường trong deque. Nhạt: đã bỏ hoặc chưa tới. Chấm đỏ: đỉnh bị cắt mất. Cạnh bản đồ
        mang số {n + 1} (phải), {n + 2} (trên), {n + 3} (trái), {n + 4} (dưới).
      </p>
    </div>
  );
}

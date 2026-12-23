import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import type { Role } from '../../engine/types';
import { ArrayView } from '../../renderers/ArrayView';
import { RoleBox } from '../../renderers/RoleBox';
import type { F3Input, F3Rect, F3State } from './trace';

const CW = 36;
const PH = 170;
const X0 = 14;
const BASE = PH + 10;

export function F3View({ step }: ViewProps<F3Input, F3State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  if (!s.h.length) return <p className="text-sm">{step.message}</p>;
  const n = s.h.length - 1;
  const maxH = Math.max(1, ...s.h);
  const sy = (v: number) => (PH * v) / maxH;
  const inStack = new Set(s.stack);
  const popped = new Set(s.done);
  const roleOf = (k: number): Role | undefined => rm.get(`c:${k}`) ?? (inStack.has(k) ? 'so-sanh' : popped.has(k) ? 'da-chot' : undefined);
  const W = X0 * 2 + (n + 1) * CW;
  const rectBox = (r: F3Rect, role: Role, dashed: boolean) => (
    <rect
      x={X0 + r.l * CW}
      y={BASE - sy(r.height)}
      width={(r.r - r.l + 1) * CW}
      height={Math.max(2, sy(r.height))}
      fill={`var(--r-${role}-f)`}
      fillOpacity={0.45}
      stroke={`var(--r-${role}-s)`}
      strokeWidth={2.5}
      strokeDasharray={dashed ? '6 4' : undefined}
    />
  );
  return (
    <div className="space-y-3">
      <svg viewBox={`0 0 ${W} ${BASE + 26}`} className="w-full" style={{ maxWidth: W * 1.3 }} role="img" aria-label="Biểu đồ cột">
        {s.h.map((v, k) => {
          const hh = Math.max(4, sy(v));
          return (
            <g key={k}>
              <RoleBox x={X0 + k * CW + 2} y={BASE - hh} w={CW - 4} h={hh} rx={3} role={k === n ? roleOf(k) ?? 'loai' : roleOf(k)} text={hh >= 22 ? v : ''} fontSize={11} />
              <text x={X0 + k * CW + CW / 2} y={BASE + 16} textAnchor="middle" fontSize={11} fill="currentColor" opacity={0.7}>
                {k === n ? 'giả' : k + 1}
              </text>
              {hh < 22 && (
                <text x={X0 + k * CW + CW / 2} y={BASE - hh - 4} textAnchor="middle" fontSize={10} fill="currentColor">
                  {v}
                </text>
              )}
            </g>
          );
        })}
        {s.bestRect && rectBox(s.bestRect, 'ket-qua', false)}
        {s.rect && rectBox(s.rect, 'dang-xet', true)}
        <line x1={X0} x2={W - X0} y1={BASE} y2={BASE} stroke="currentColor" strokeOpacity={0.5} />
      </svg>
      <p className="text-sm text-muted">Khung nét đứt: hình chữ nhật vừa tính khi lấy một cột ra. Khung đỏ: lớn nhất tới giờ. Cột gạch: đang nằm trong ngăn xếp.</p>
      {s.stack.length > 0 ? (
        <ArrayView
          values={s.stack.map((k) => String(s.h[k]))}
          roles={s.stack.map((k) => rm.get(`c:${k}`) ?? 'so-sanh')}
          indexLabel={(p) => (s.stack[p] === n ? 'giả' : `cột ${s.stack[p] + 1}`)}
          pointers={[{ index: s.stack.length - 1, label: 'đỉnh' }]}
          cell={46}
          maxScale={1.1}
          title="Ngăn xếp (đáy bên trái), chiều cao tăng dần"
        />
      ) : (
        <p className="text-sm">Ngăn xếp rỗng.</p>
      )}
    </div>
  );
}

import type { ViewProps } from '../../components/sim-types';
import type { Role } from '../../engine/types';
import { PlaneView, PPoint, PSeg } from '../../renderers/PlaneView';
import type { K9Input, K9State } from './trace';

export function K9View({ step }: ViewProps<K9Input, K9State, undefined>) {
  const s = step.state;
  if (!s.pts.length) return <p className="text-sm">{step.message}</p>;
  const byId = new Map(s.pts.map((p) => [p.id, p]));
  const seg = new Set(s.seg);
  const strip = new Set(s.strip);
  const ys = s.pts.map((p) => p.y);
  const y0 = Math.min(...ys) - 1;
  const y1 = Math.max(...ys) + 1;
  const segPts = s.seg.map((id) => byId.get(id)!);
  const sx = segPts.map((p) => p.x);
  const d = Number.isFinite(s.best) ? Math.sqrt(s.best) : null;
  const showStrip = (s.phase === 'tron' || s.phase === 'dai') && s.midx !== null && d !== null;
  return (
    <div className="space-y-2">
      <PlaneView fit={s.pts.map((p) => [p.x, p.y] as [number, number])} axes={false} label="Các trạm, đường chia và dải giữa">
        {(P) => (
          <>
            {segPts.length > 0 && (
              <rect x={P.X(Math.min(...sx)) - 10} y={P.Y(y1)} width={P.X(Math.max(...sx)) - P.X(Math.min(...sx)) + 20} height={P.Y(y0) - P.Y(y1)} className="rb rb-chua-xet" style={{ fillOpacity: 0.5 }} rx={6} />
            )}
            {showStrip && <rect x={P.X(s.midx! - d!)} y={P.Y(y1)} width={P.X(s.midx! + d!) - P.X(s.midx! - d!)} height={P.Y(y0) - P.Y(y1)} className="rb rb-so-sanh" style={{ fillOpacity: 0.3, strokeDasharray: '4 3' }} />}
            {s.midx !== null && <PSeg P={P} a={[s.midx, y0]} b={[s.midx, y1]} role="dang-xet" />}
            {s.pair && <PSeg P={P} a={[byId.get(s.pair[0])!.x, byId.get(s.pair[0])!.y]} b={[byId.get(s.pair[1])!.x, byId.get(s.pair[1])!.y]} role="ket-qua" />}
            {s.cmp && <PSeg P={P} a={[byId.get(s.cmp[0])!.x, byId.get(s.cmp[0])!.y]} b={[byId.get(s.cmp[1])!.x, byId.get(s.cmp[1])!.y]} role="so-sanh" />}
            {s.pts.map((p) => {
              const role: Role = s.cmp && s.cmp.includes(p.id) ? 'so-sanh' : s.pair && s.pair.includes(p.id) && s.phase === 'in' ? 'ket-qua' : strip.has(p.id) ? 'dang-xet' : seg.has(p.id) ? 'da-chot' : 'chua-xet';
              return <PPoint key={p.id} P={P} x={p.x} y={p.y} role={role} label={`#${p.id}`} r={4.5} />;
            })}
          </>
        )}
      </PlaneView>
      <div className="flex flex-wrap gap-x-6 gap-y-1 text-sm">
        <div>
          <span className="text-muted">best (khoảng cách²): </span>
          <span className="font-mono font-bold">{Number.isFinite(s.best) ? s.best : '∞'}</span>
        </div>
        <div>
          <span className="text-muted">Độ sâu đệ quy: </span>
          <span className="font-mono">{s.depth}</span>
        </div>
        {d !== null && (
          <div>
            <span className="text-muted">d = √best ≈ </span>
            <span className="font-mono">{d.toFixed(2)}</span>
          </div>
        )}
      </div>
      <p className="text-xs text-muted">
        Khung xám: các điểm của lời gọi hiện tại. Đường xanh: đường chia x = midx. Dải vàng: |x − midx| &lt; d. Đoạn đỏ: cặp tốt nhất hiện tại; nét đứt vàng: cặp đang so.
      </p>
    </div>
  );
}

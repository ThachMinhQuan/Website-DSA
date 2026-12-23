import type { ViewProps } from '../../components/sim-types';
import type { Role } from '../../engine/types';
import { PlaneView, PPoint, PPoly, PSeg } from '../../renderers/PlaneView';
import type { K7Input, K7State, Pt } from './trace';

const eq = (a: Pt | null, b: Pt) => !!a && a[0] === b[0] && a[1] === b[1];

export function K7View({ step }: ViewProps<K7Input, K7State, undefined>) {
  const s = step.state;
  if (!s.sorted.length) return <p className="text-sm">{step.message}</p>;
  const lower = s.h.slice(0, s.start);
  const chain = s.h.slice(s.start);
  const inH = (p: Pt) => s.h.some((q) => eq(q, p));
  return (
    <div className="space-y-2">
      <PlaneView fit={s.sorted} axes={false} label="Các cọc, ngăn xếp chuỗi đơn điệu và bao lồi">
        {(P) => (
          <>
            {s.hull && s.hull.length >= 3 && <PPoly P={P} pts={s.hull} role="da-chot" fillOpacity={0.25} />}
            {s.hull && s.hull.length === 2 && <PSeg P={P} a={s.hull[0]} b={s.hull[1]} role="da-chot" />}
            {!s.hull && lower.length >= 2 && lower.slice(1).map((q, k) => <PSeg key={`l${k}`} P={P} a={lower[k]} b={q} role="da-chot" />)}
            {!s.hull && lower.length >= 1 && chain.length >= 1 && <PSeg P={P} a={lower[lower.length - 1]} b={chain[0]} role="da-chot" />}
            {!s.hull && chain.slice(1).map((q, k) => <PSeg key={`c${k}`} P={P} a={chain[k]} b={q} role="dang-xet" arrow />)}
            {s.dropped && <PSeg P={P} a={s.dropped} b={s.cur!} role="loai" />}
            {s.cur && s.h.length > 0 && !eq(s.cur, s.h[s.h.length - 1]) && <PSeg P={P} a={s.h[s.h.length - 1]} b={s.cur} role="so-sanh" />}
            {s.sorted.map((p, k) => {
              const role: Role = eq(s.cur, p) ? 'so-sanh' : eq(s.dropped, p) ? 'loai' : s.hull ? (s.hull.some((q) => eq(q, p)) ? 'ket-qua' : 'loai') : inH(p) ? 'dang-xet' : 'chua-xet';
              return <PPoint key={k} P={P} x={p[0]} y={p[1]} role={role} label={String(k + 1)} r={5} dx={6} dy={-6} />;
            })}
          </>
        )}
      </PlaneView>
      <div className="flex flex-wrap gap-x-6 gap-y-1 text-sm">
        <div>
          <span className="text-muted">Lượt: </span>
          <span className="font-mono">{s.phase === 'sap-xep' ? '—' : s.pass === 0 ? 'nửa dưới' : 'nửa trên'}</span>
        </div>
        <div>
          <span className="text-muted">Ngăn xếp: </span>
          <span className="font-mono">{chain.map((p) => `(${p[0]},${p[1]})`).join(' ') || '∅'}</span>
        </div>
        {s.area !== null && (
          <div>
            <span className="text-muted">Diện tích: </span>
            <span className="font-mono font-bold">{s.area}</span>
          </div>
        )}
      </div>
      <p className="text-xs text-muted">
        Số cạnh điểm: thứ tự sau khi sắp theo (x, y). Xanh lá: nửa dưới đã xong. Mũi tên xanh đậm: chuỗi đang dựng. Vàng: điểm mới đang xét. Nét chấm mờ: đỉnh vừa bị bỏ vì không rẽ trái.
      </p>
    </div>
  );
}

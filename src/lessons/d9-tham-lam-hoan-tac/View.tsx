import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import { ArrayView } from '../../renderers/ArrayView';
import { RoleBox } from '../../renderers/RoleBox';
import type { D9Input, D9State } from './trace';

export function D9View({ step }: ViewProps<D9Input, D9State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  if (!s.p.length) return <p className="text-sm">Lợi nhuận: {s.profit}{s.best !== null ? ` (có hoàn tác: ${s.best})` : ''}</p>;

  const n = s.p.length;
  const maxP = Math.max(...s.p);
  const W = 540;
  const left = 10;
  const colW = (W - 2 * left) / n;
  const barMax = 120;
  const top = 34; // chỗ cho cung giao dịch
  const H = top + barMax + 34;
  const cx = (i: number) => left + i * colW + colW / 2;
  const y = (v: number) => top + barMax - (v / maxP) * barMax;
  return (
    <div className="space-y-3">
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ maxWidth: W * 1.2 }} role="img" aria-label="Biểu đồ giá theo ngày và các giao dịch">
        {s.trades.map((t, k) => {
          const x1 = cx(t.buy);
          const x2 = cx(t.sell);
          const ya = Math.min(y(s.p[t.buy]), y(s.p[t.sell])) - 6;
          const peak = Math.max(4, ya - 18 - (k % 2) * 8);
          return <path key={k} d={`M ${x1} ${y(s.p[t.buy]) - 4} Q ${(x1 + x2) / 2} ${peak - 10} ${x2} ${y(s.p[t.sell]) - 4}`} fill="none" stroke="var(--r-ket-qua-s)" strokeWidth={2} />;
        })}
        {s.p.map((v, i) => {
          const role = rm.get(`d:${i}`) ?? (i <= s.cur || s.cur < 0 ? 'da-chot' : 'chua-xet');
          return (
            <g key={i}>
              <RoleBox x={left + i * colW + 3} y={y(v)} w={colW - 6} h={top + barMax - y(v) + 2} rx={3} role={role} text={colW > 26 ? String(v) : ''} fontSize={11} />
              <text x={cx(i)} y={H - 10} fontSize={11} textAnchor="middle" className="svg-muted">
                {i + 1}
              </text>
            </g>
          );
        })}
      </svg>
      <div className="min-w-0">
        <ArrayView
          values={s.heap.map((t) => t.price)}
          roles={s.heap.map((t) => rm.get(`t:${t.kind}:${t.day}`) ?? (t.kind === 'hoan' ? 'so-sanh' : undefined))}
          indexLabel={(i) => `${s.heap[i].kind === 'mua' ? 'mua' : 'hoàn'} ${s.heap[i].day + 1}`}
          cell={48}
          maxScale={1}
          title="Heap nhỏ nhất các vé (đỉnh ở ô đầu); nhãn dưới: loại vé và ngày"
        />
      </div>
      {s.trades.length > 0 && (
        <p className="text-sm">
          Giao dịch hiện tại: {s.trades.map((t) => `${t.buy + 1}→${t.sell + 1}`).join(', ')}. Lợi nhuận <b>{s.profit}</b>
          {s.best !== null && s.cur < 0 ? `; có hoàn tác được ${s.best}` : ''}.
        </p>
      )}
    </div>
  );
}

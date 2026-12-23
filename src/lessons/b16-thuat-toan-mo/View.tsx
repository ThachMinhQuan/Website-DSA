import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import { ArrayView } from '../../renderers/ArrayView';
import type { B16Input, B16State } from './trace';

export function B16View({ step }: ViewProps<B16Input, B16State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  const hasWin = s.curR >= s.curL;
  const pointers = [
    { index: Math.min(s.curL, s.a.length - 1), label: 'curL' },
    ...(s.curR >= 0 ? [{ index: s.curR, label: 'curR' }] : []),
  ];
  const current = s.k >= 0 ? s.order[s.k] : -1;
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-1.5 text-sm" aria-label="Các truy vấn theo thứ tự xử lý">
        <span className="text-muted mr-1">Thứ tự xử lý (B = {s.B}):</span>
        {s.order.map((id) => {
          const [l, r] = s.qs[id];
          const done = s.ans[id] !== null && id !== current;
          return (
            <span
              key={id}
              className={`px-2 py-0.5 rounded border font-mono ${id === current ? 'border-current font-bold svg-accent' : done ? 'border-line text-muted' : 'border-line'}`}
            >
              #{id + 1} [{l},{r}] khối {Math.floor((l - 1) / s.B)}
              {s.ans[id] !== null ? ` → ${s.ans[id]}` : ''}
            </span>
          );
        })}
      </div>
      <ArrayView
        values={s.a}
        roles={s.a.map((_, i) => rm.get(`a:${i}`) ?? (hasWin && i >= s.curL && i <= s.curR ? 'da-chot' : undefined))}
        pointers={pointers}
        regions={hasWin ? [{ from: s.curL, to: s.curR, label: 'cửa sổ' }] : []}
        indexLabel={(i) => String(i + 1)}
        cell={42}
        title="Dãy a và cửa sổ hiện tại"
      />
      <div>
        <p className="text-sm text-muted">Mảng đếm cnt[x] của cửa sổ (nhãn dưới ô là giá trị x)</p>
        <ArrayView values={s.cnt} roles={s.cnt.map((c, x) => rm.get(`c:${x}`) ?? (c > 0 ? 'da-chot' : undefined))} cell={38} maxScale={1} title="Mảng đếm" />
      </div>
      <p className="text-sm">
        Số giá trị khác nhau trong cửa sổ: <b>{s.distinct}</b>. Tổng bước di chuyển: <b>{s.moves}</b>
      </p>
    </div>
  );
}

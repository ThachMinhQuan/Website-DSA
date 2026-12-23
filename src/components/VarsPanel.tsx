import type { Step } from '../engine/types';

const COUNTER_LABEL: Record<string, string> = { compare: 'Phép so sánh', assign: 'Phép gán', visit: 'Lượt thăm', swap: 'Đổi chỗ hoặc dời' };

/** Bảng biến của bước hiện tại; biến vừa đổi giá trị được tô nền. Kèm bộ đếm và ngăn xếp lời gọi. */
export function VarsPanel<S>({ step, prev }: { step: Step<S>; prev?: Step<S> }) {
  const entries = Object.entries(step.vars);
  const counters = Object.entries(step.counters).filter(([, v]) => v !== undefined);
  return (
    <div className="border border-line rounded-lg bg-paper">
      <table className="w-full text-sm">
        <caption className="text-left font-semibold px-3 pt-2 pb-1">Biến đang theo dõi</caption>
        <tbody>
          {entries.length === 0 && (
            <tr>
              <td className="px-3 py-1 text-muted">Chưa có biến nào.</td>
            </tr>
          )}
          {entries.map(([k, v]) => {
            const changed = prev && prev.vars[k] !== v;
            return (
              <tr key={k} className="border-t border-line">
                <th scope="row" className="text-left font-mono font-medium px-3 py-1 w-2/5">
                  {k}
                </th>
                <td className={`font-mono px-3 py-1 break-all ${changed ? 'bg-hl' : ''}`}>
                  {String(v)}
                  {changed && <span className="sr-only"> (vừa đổi)</span>}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      {counters.length > 0 && (
        <dl className="flex flex-wrap gap-x-5 gap-y-1 px-3 py-2 border-t border-line text-sm">
          {counters.map(([k, v]) => (
            <div key={k} className="flex gap-2">
              <dt className="text-muted">{COUNTER_LABEL[k] ?? k}</dt>
              <dd className="font-mono font-semibold">{v}</dd>
            </div>
          ))}
        </dl>
      )}
      {step.callStack && (
        <div className="border-t border-line px-3 py-2">
          <p className="text-sm font-semibold mb-1">Ngăn xếp lời gọi (đỉnh ở trên)</p>
          {step.callStack.length === 0 ? (
            <p className="text-sm text-muted">Rỗng.</p>
          ) : (
            <ol className="flex flex-col gap-1">
              {[...step.callStack].reverse().map((f, i) => (
                <li key={i} className={`font-mono text-sm px-2 py-1 rounded border ${i === 0 ? 'border-[var(--r-dang-xet-s)] bg-[var(--r-dang-xet-f)]' : 'border-line'}`}>
                  {f.name}
                  <span className="text-muted"> {f.detail}</span>
                </li>
              ))}
            </ol>
          )}
        </div>
      )}
    </div>
  );
}

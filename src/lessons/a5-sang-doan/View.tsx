import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import { ArrayView } from '../../renderers/ArrayView';
import type { A5Input, A5State } from './trace';

const PER_ROW = 10;

export function A5View({ step }: ViewProps<A5Input, A5State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  const len = s.seg.length;
  const digits = String(s.R).length;
  const cell = Math.max(44, digits * 10 + 14);
  const rows: number[][] = [];
  for (let k = 0; k < len; k += PER_ROW) rows.push(Array.from({ length: Math.min(PER_ROW, len - k) }, (_, t) => k + t));
  const pi = s.p !== null ? s.primes.indexOf(s.p) : -1;
  const from = Math.max(0, Math.min(pi - 8, s.primes.length - 18));
  const shown = s.primes.slice(from, from + 18);
  return (
    <div>
      <div className="text-sm mb-2">
        Số nguyên tố ≤ √R:{' '}
        {from > 0 && <span className="text-muted">… </span>}
        {shown.map((p) => (
          <span key={p} className={`font-mono mr-1.5 ${p === s.p ? 'font-bold text-accent underline underline-offset-4' : s.p !== null && p < s.p ? 'text-muted' : ''}`}>
            {p}
          </span>
        ))}
        {from + 18 < s.primes.length && <span className="text-muted">… ({s.primes.length} số)</span>}
        {s.primes.length === 0 && <span className="text-muted">không có (R &lt; 4)</span>}
      </div>
      {s.p !== null && s.start !== null && (
        <p className="font-mono text-sm mb-1">
          p = {s.p}: gạch từ {s.start}, bước {s.p}
        </p>
      )}
      <div className="grid gap-1">
        {rows.map((ks, r) => (
          <ArrayView
            key={r}
            values={ks.map((k) => s.L + k)}
            roles={ks.map((k) => rm.get(`s:${k}`))}
            indexLabel={(t) => String(ks[t])}
            cell={cell}
            maxScale={1.2}
            title={`Các số từ ${s.L + ks[0]} đến ${s.L + ks[ks.length - 1]}`}
          />
        ))}
      </div>
      <p className="text-sm text-muted mt-1">Số nhỏ dưới mỗi ô là chỉ số x − L trong mảng seg.</p>
    </div>
  );
}

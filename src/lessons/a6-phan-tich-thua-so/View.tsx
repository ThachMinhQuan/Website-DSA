import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import { ArrayView } from '../../renderers/ArrayView';
import type { A6Input, A6State } from './trace';

const PER_ROW = 10;

export function A6View({ step }: ViewProps<A6Input, A6State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  const vs = Array.from({ length: s.N - 1 }, (_, k) => k + 2);
  const rows: number[][] = [];
  for (let k = 0; k < vs.length; k += PER_ROW) rows.push(vs.slice(k, k + PER_ROW));
  return (
    <div className="grid gap-4 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] items-start">
      <div>
        <p className="text-sm mb-1">Bảng spf[v] (số v ghi dưới ô)</p>
        <div className="grid gap-0.5">
          {rows.map((r, k) => (
            <ArrayView
              key={k}
              values={r.map((v) => (s.spf[v] ? s.spf[v] : ''))}
              roles={r.map((v) => rm.get(`v:${v}`))}
              indexLabel={(t) => String(r[t])}
              cell={40}
              maxScale={1.2}
              title={`spf của các số từ ${r[0]} đến ${r[r.length - 1]}`}
            />
          ))}
        </div>
      </div>
      <div>
        <p className="text-sm mb-1">Phân tích</p>
        {s.phase === 'pt' ? (
          <div className="font-mono text-[0.95rem] leading-7">
            {s.rows.map((r, k) => (
              <div key={k}>
                {r.x} = <b>{r.p}</b> × {r.x / r.p}
              </div>
            ))}
            {s.x !== null && s.x > 1 && <div className="text-accent">x = {s.x}, tra spf[{s.x}] = {s.spf[s.x]}</div>}
            {s.res.length > 0 && (
              <div className="mt-2 pt-2 border-t border-line">
                Kết quả:{' '}
                <b>
                  {s.res.map(([p, e], k) => (
                    <span key={k}>
                      {k ? ' · ' : ''}
                      {p}
                      {e > 1 && <sup>{e}</sup>}
                    </span>
                  ))}
                </b>
              </div>
            )}
          </div>
        ) : (
          <p className="text-muted text-sm">Đang dựng bảng spf. Khi xong, mỗi bước phân tích chỉ cần tra bảng một lần.</p>
        )}
      </div>
    </div>
  );
}

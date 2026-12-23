import type { ViewProps } from '../../components/sim-types';
import { ArrayView } from '../../renderers/ArrayView';
import type { L3Input, L3State } from './trace';

export function L3View({ step }: ViewProps<L3Input, L3State, undefined>) {
  const s = step.state;
  if (s.phase === 'none') return <p className="text-sm">{step.message}</p>;
  const p = s.params;
  const recent = s.history.slice(-8);
  const diff = s.A !== null && s.B !== null && s.A !== s.B;
  return (
    <div className="space-y-3">
      <p className="text-sm">
        <span className="text-muted">Bộ sinh: </span>
        <span className="font-mono">
          seed = {p.seed}, R = {p.R}, n ∈ [1, {p.nmax}], a_i ∈ [{p.lo}, {p.hi}]
        </span>
      </p>
      {s.a.length > 0 && (
        <>
          <p className="text-sm font-semibold">Lượt {s.t}</p>
          <ArrayView
            values={s.a}
            roles={s.a.map((_, k) => (s.best && k >= s.best[0] && k <= s.best[1] ? (diff ? 'ket-qua' : 'da-chot') : 'chua-xet'))}
            regions={s.best ? [{ from: s.best[0], to: s.best[1], label: `trâu: ${s.A}` }] : []}
            indexLabel={(i) => String(i + 1)}
            cell={44}
            maxScale={1.2}
            title="Bộ test của lượt hiện tại, đoạn tốt nhất theo trâu"
          />
          <div className="flex flex-wrap gap-x-6 text-sm">
            <div>
              <span className="text-muted">Trâu: </span>
              <span className="font-mono font-bold">{s.A ?? '…'}</span>
            </div>
            <div>
              <span className="text-muted">Nhanh: </span>
              <span className={`font-mono font-bold ${diff ? 'text-[var(--r-ket-qua-s)]' : ''}`}>{s.B ?? '…'}</span>
            </div>
          </div>
        </>
      )}
      {recent.length > 0 && (
        <table className="text-sm">
          <thead>
            <tr className="text-muted">
              <th className="pr-4 text-left font-normal">Lượt</th>
              <th className="pr-4 text-left font-normal">Dãy</th>
              <th className="pr-4 text-left font-normal">Trâu</th>
              <th className="pr-4 text-left font-normal">Nhanh</th>
              <th className="text-left font-normal"></th>
            </tr>
          </thead>
          <tbody className="font-mono">
            {recent.map((r) => (
              <tr key={r.t} className={r.A !== r.B ? 'font-bold' : ''}>
                <td className="pr-4">{r.t}</td>
                <td className="pr-4">[{r.a.join(', ')}]</td>
                <td className="pr-4">{r.A}</td>
                <td className="pr-4">{r.B}</td>
                <td>{r.A === r.B ? 'khớp' : 'KHÁC'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <p className="text-xs text-muted">Bảng chỉ giữ 8 lượt gần nhất. Ngoặc phía trên dãy: đoạn có tổng lớn nhất do trâu tìm được.</p>
    </div>
  );
}

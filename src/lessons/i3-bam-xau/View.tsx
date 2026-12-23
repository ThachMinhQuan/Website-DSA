import type { ViewProps } from '../../components/sim-types';
import type { Role } from '../../engine/types';
import { GridView } from '../../renderers/GridView';
import type { I3Input, I3State } from './trace';

const CHUNK = 5;

export function I3View({ step }: ViewProps<I3Input, I3State, undefined>) {
  const s = step.state;
  if (!s.s) return <p className="text-sm">{step.message}</p>;
  const n = s.s.length;
  const q = s.cur >= 0 ? s.rows[s.cur] : undefined;
  const final = step.anchor === 'so' && q;

  // vai trò của cột i (h[i], và ký tự s[i−1] nằm ở cột i)
  const charRole = (i: number): Role | undefined => {
    if (!q || i === 0) return undefined;
    const in1 = i >= q.l1 && i <= q.r1;
    const in2 = i >= q.l2 && i <= q.r2;
    if (!in1 && !in2) return undefined;
    if (final) return q.res ? 'ket-qua' : 'loai';
    return in2 ? 'so-sanh' : 'dang-xet';
  };
  const hRole = (i: number): Role | undefined => {
    if (s.cur === -1) {
      if (i === s.built) return 'dang-xet';
      if (i === s.built - 1) return 'so-sanh';
      return undefined;
    }
    if (q && step.anchor === 'doan') {
      if (i === q.r1 || i === q.l1 - 1) return 'dang-xet';
      if (i === q.r2 || i === q.l2 - 1) return 'so-sanh';
    }
    return undefined;
  };

  return (
    <div className="space-y-3">
      {Array.from({ length: Math.ceil((n + 1) / CHUNK) }, (_, k) => {
        const from = k * CHUNK;
        const cols = Array.from({ length: Math.min(CHUNK, n + 1 - from) }, (_, c) => from + c);
        const roles = new Map<string, Role>();
        cols.forEach((i, c) => {
          const cr = charRole(i);
          if (cr) roles.set(`0,${c}`, cr);
          const hr = hRole(i);
          if (hr) {
            roles.set(`1,${c}`, hr);
            roles.set(`2,${c}`, hr);
          }
        });
        // khúc cuối ít cột: thu hẹp khung theo tỉ lệ để ô cùng cỡ với các khúc trên
        const full = 64 + CHUNK * 82 + 8;
        return (
          <div key={k} style={{ width: `${((64 + cols.length * 82 + 8) / full) * 100}%` }}>
            <GridView
              values={[cols.map((i) => (i === 0 ? '' : s.s[i - 1])), cols.map((i) => (i <= s.built ? String(s.h1[i]) : '·')), cols.map((i) => (i <= s.built ? String(s.h2[i]) : '·'))]}
              roles={roles}
              rowHeaders={['ký tự', 'h₁ (M₁)', 'h₂ (M₂)']}
              colHeaders={cols.map(String)}
              cellW={82}
              cellH={30}
              title={`Mã tiền tố h[${from}..${cols[cols.length - 1]}]; cột i chứa ký tự thứ i và mã của i ký tự đầu`}
            />
          </div>
        );
      })}
      {s.cur !== -1 && (
        <table className="w-full text-left font-mono text-xs">
          <thead className="text-muted">
            <tr>
              <th className="py-1 pr-2">#</th>
              <th className="pr-2">đoạn 1</th>
              <th className="pr-2">đoạn 2</th>
              <th className="pr-2">mã 1 (M₁ / M₂)</th>
              <th className="pr-2">mã 2 (M₁ / M₂)</th>
              <th>KQ</th>
            </tr>
          </thead>
          <tbody>
            {s.rows.map((r, k) => (
              <tr key={k} className={k === s.cur ? 'font-bold' : k > s.cur && s.cur >= 0 ? 'text-muted' : ''}>
                <td className="py-0.5 pr-2">{k + 1}</td>
                <td className="pr-2">
                  [{r.l1},{r.r1}] {s.s.slice(r.l1 - 1, r.r1)}
                </td>
                <td className="pr-2">
                  [{r.l2},{r.r2}] {s.s.slice(r.l2 - 1, r.r2)}
                </td>
                <td className="pr-2">{r.a1 !== undefined ? `${r.a1} / ${r.a2}` : r.res !== undefined ? 'khác độ dài' : ''}</td>
                <td className="pr-2">{r.b1 !== undefined ? `${r.b1} / ${r.b2}` : ''}</td>
                <td>{r.res === undefined ? '' : r.res ? 'YES' : 'NO'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

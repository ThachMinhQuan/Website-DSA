import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import type { Role } from '../../engine/types';
import { GridView, type GridArrow } from '../../renderers/GridView';
import type { E5Input, E5State } from './trace';

export function E5View({ step }: ViewProps<E5Input, E5State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  if (!s.dp.length) return <p className="text-sm">LCS: {s.res.length > 80 ? `${s.res.slice(0, 80)}…` : s.res || '(rỗng)'}</p>;
  const n = s.s.length;
  const m = s.t.length;
  const roles = new Map<string, Role>();
  const onPath = new Set(s.path.map(([a, b]) => `${a},${b}`));
  for (let i = 0; i <= n; i++)
    for (let j = 0; j <= m; j++) {
      const r = rm.get(`d:${i},${j}`) ?? (onPath.has(`${i},${j}`) ? 'so-sanh' : s.dp[i][j] !== null && i > 0 && j > 0 ? 'da-chot' : undefined);
      if (r) roles.set(`${i},${j}`, r);
    }
  const arrows: GridArrow[] = [];
  if (s.cur) for (const f of s.src) arrows.push({ from: f, to: s.cur, role: 'dang-xet' });
  for (let k = 0; k + 1 < s.path.length; k++) arrows.push({ from: s.path[k], to: s.path[k + 1], role: 'ket-qua' });
  return (
    <div className="space-y-2">
      <GridView
        values={s.dp.map((r) => r.map((v) => (v === null ? '' : String(v))))}
        roles={roles}
        arrows={arrows}
        rowHeaders={['∅', ...[...s.s].map((c, i) => `${i + 1} ${c}`)]}
        colHeaders={['∅', ...[...s.t]]}
        corner="s \ t"
        cellW={40}
        cellH={34}
        title="Bảng dp của LCS"
      />
      {s.res && (
        <p className="text-sm">
          Ký tự đã lấy (theo thứ tự truy vết, ngược): <span className="font-mono">{s.res}</span>
        </p>
      )}
    </div>
  );
}

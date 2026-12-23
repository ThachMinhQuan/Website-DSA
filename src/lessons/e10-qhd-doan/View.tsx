import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import type { Role } from '../../engine/types';
import { ArrayView, type Region } from '../../renderers/ArrayView';
import { GridView, type GridArrow } from '../../renderers/GridView';
import type { E10Input, E10State } from './trace';

export function E10View({ step }: ViewProps<E10Input, E10State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  if (!s.a.length) return <p className="text-sm">Chi phí nhỏ nhất: {step.vars['chi phí']}</p>;
  const n = s.a.length;
  const values: string[][] = [];
  const roles = new Map<string, Role>();
  for (let l = 1; l <= n; l++) {
    const row: string[] = [];
    for (let r = 1; r <= n; r++) {
      const v = r >= l ? s.dp[l][r] : null;
      row.push(v === null ? '' : String(v));
      const role = rm.get(`d:${l},${r}`) ?? (r > l && v !== null ? 'da-chot' : undefined);
      if (role) roles.set(`${l - 1},${r - 1}`, role);
    }
    values.push(row);
  }
  const arrows: GridArrow[] = [];
  const regions: Region[] = [];
  if (s.l && s.r) {
    if (s.k) {
      arrows.push({ from: [s.l - 1, s.k - 1], to: [s.l - 1, s.r - 1], role: 'so-sanh' }, { from: [s.k, s.r - 1], to: [s.l - 1, s.r - 1], role: 'so-sanh' });
      regions.push({ from: s.l - 1, to: s.k - 1, label: 'trái' }, { from: s.k, to: s.r - 1, label: 'phải' });
    } else regions.push({ from: s.l - 1, to: s.r - 1, label: 'đoạn' });
  }
  const pileRoles: (Role | undefined)[] = s.a.map((_, i) => (s.l && i + 1 >= s.l && i + 1 <= s.r ? 'dang-xet' : undefined));
  const big = Math.max(...values.flat().map((v) => v.length));
  return (
    <div className="space-y-3">
      <ArrayView values={s.a} roles={pileRoles} regions={regions} indexLabel={(i) => String(i + 1)} cell={40} maxScale={1.1} title="Các đống đá" />
      <GridView
        values={values}
        roles={roles}
        arrows={arrows}
        rowHeaders={s.a.map((_, i) => String(i + 1))}
        colHeaders={s.a.map((_, i) => String(i + 1))}
        corner="l \ r"
        cellW={big > 3 ? 48 : 40}
        cellH={34}
        title="dp[l][r]: chi phí nhỏ nhất gộp đoạn l..r"
      />
      {s.expr && <p className="text-sm font-mono break-words">Thứ tự gộp: {s.expr}</p>}
    </div>
  );
}

import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import type { Role } from '../../engine/types';
import { GridView, type GridArrow } from '../../renderers/GridView';
import type { E2Input, E2State } from './trace';

export function E2View({ step }: ViewProps<E2Input, E2State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  if (!s.a.length) return <p className="text-sm">Đường đi: {s.dirs.length > 80 ? `${s.dirs.slice(0, 80)}…` : s.dirs || '(rỗng)'}</p>;
  const m = s.a.length;
  const n = s.a[0].length;
  const dpRoles = new Map<string, Role>();
  const aRoles = new Map<string, Role>();
  for (let i = 0; i < m; i++)
    for (let j = 0; j < n; j++) {
      const r = rm.get(`d:${i},${j}`) ?? (s.dp[i][j] !== null ? 'da-chot' : undefined);
      if (r) dpRoles.set(`${i},${j}`, r);
      const ra = rm.get(`d:${i},${j}`);
      if (ra === 'dang-xet' || ra === 'ket-qua') aRoles.set(`${i},${j}`, ra);
    }
  const arrows: GridArrow[] = [];
  if (s.cur && s.from) arrows.push({ from: s.from, to: s.cur, role: 'dang-xet' });
  for (let k = 0; k + 1 < s.path.length; k++) arrows.push({ from: s.path[k + 1], to: s.path[k], role: 'ket-qua' });
  const headers = { rowHeaders: s.a.map((_, i) => `hàng ${i + 1}`), colHeaders: s.a[0].map((_, j) => String(j + 1)) };
  return (
    <div className="flex flex-wrap gap-4">
      <div className="min-w-0 flex-1" style={{ minWidth: 200 }}>
        <p className="text-sm text-muted mb-1">Giá trị a</p>
        <GridView values={s.a.map((r) => r.map(String))} roles={aRoles} {...headers} cellW={44} title="Lưới giá trị" />
      </div>
      <div className="min-w-0 flex-1" style={{ minWidth: 200 }}>
        <p className="text-sm text-muted mb-1">dp: tổng lớn nhất từ ô đầu tới ô này</p>
        <GridView values={s.dp.map((r) => r.map((v) => (v === null ? '' : String(v))))} roles={dpRoles} arrows={arrows} {...headers} cellW={44} title="Bảng dp" />
      </div>
    </div>
  );
}

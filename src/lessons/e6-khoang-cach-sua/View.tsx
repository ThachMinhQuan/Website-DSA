import type { ViewProps } from '../../components/sim-types';
import { roleMap } from '../../engine/roles';
import type { Role } from '../../engine/types';
import { GridView, type GridArrow } from '../../renderers/GridView';
import type { E6Input, E6State } from './trace';

export function E6View({ step }: ViewProps<E6Input, E6State, undefined>) {
  const s = step.state;
  const rm = roleMap(step.marks);
  if (!s.dp.length) return <p className="text-sm">Khoảng cách chỉnh sửa: {step.vars['khoảng cách']}</p>;
  const n = s.s.length;
  const m = s.t.length;
  const roles = new Map<string, Role>();
  for (let i = 0; i <= n; i++)
    for (let j = 0; j <= m; j++) {
      const r = rm.get(`d:${i},${j}`) ?? (s.dp[i][j] !== null && (i > 0 && j > 0) ? 'da-chot' : undefined);
      if (r) roles.set(`${i},${j}`, r);
    }
  const arrows: GridArrow[] = [];
  if (s.cur && s.src) arrows.push({ from: s.src, to: s.cur, role: 'dang-xet' });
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
        title="Bảng dp khoảng cách chỉnh sửa"
      />
      <p className="text-sm text-muted">Đi xuống: xóa một ký tự của s. Sang phải: chèn một ký tự của t. Đi chéo: giữ (nếu giống) hoặc thay.</p>
      {s.ops.length > 0 && <p className="text-sm font-mono break-words">{s.ops.join(' · ')}</p>}
    </div>
  );
}
